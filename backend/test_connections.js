// Standalone integration test. Only the local Express server and disposable MongoDB are real.
const assert=require('node:assert/strict');
const mongoose=require('mongoose');
const express=require('express');
const {MongoMemoryServer}=require('mongodb-memory-server-core');
const store=require('./store');
const {generateToken}=require('./middleware/auth');
const router=require('./routes/social');
const crypto=require('node:crypto');
const realFetch=global.fetch;
let server,mongo,base;
const example=name=>name+'@example.test';
async function run(){
  Object.assign(process.env,{DISCOVERY_PUBLIC_ORIGIN:'https://api.example.test',
    DISCOVERY_MATCH_KEY:crypto.randomBytes(32).toString('hex'),FACEBOOK_GRAPH_VERSION:'v25.0',
    GOOGLE_CLIENT_ID:'fixture',GOOGLE_CLIENT_SECRET:'fixture',FACEBOOK_APP_ID:'fixture',FACEBOOK_APP_SECRET:'fixture'});
  mongo=await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await Promise.all([mongoose.model('DiscoveryLink').init(),mongoose.model('DiscoveryFlow').init()]);
  const app=express();
  app.use(express.json());
  app.use('/api/social',router);
  await new Promise(resolve=>{server=app.listen(0,'127.0.0.1',resolve)});
  base='http://127.0.0.1:'+server.address().port+'/api/social';
  const users={};
  for(const name of ['Alice','Bob','Cara','Other']){
    users[name]=await store.createUser({username:name,email:example(name),password:'fixture'});
  }
  const call=async(name,path,method='GET',body,status=200)=>{
    const res=await realFetch(base+path,{method,headers:{Authorization:'Bearer '+generateToken(users[name]),
      'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    assert.equal(res.status,status,path);
    return res.json();
  };
  const cards=async(name='Alice')=>(await call(name,'?recommend=connections')).people.map(p=>p.username).sort();
  global.fetch=async(raw,opts)=>{
    const url=new URL(raw), name=opts.body?.get('code')||opts.headers.Authorization.slice(7);
    const google=url.hostname.endsWith('googleapis.com');
    let result;
    if(opts.method==='POST')result={access_token:name};
    else if(url.pathname.endsWith('userinfo'))result={sub:name,email:example(name).toUpperCase(),email_verified:name!=='Other'};
    else if(google){
      const entries=name==='Alice'?(url.searchParams.has('pageToken')?['Bob']:['Other']):[];
      result={connections:entries.map(n=>({emailAddresses:[{value:example(n)}]}))};
      if(name==='Alice'&&!url.searchParams.has('pageToken'))result.nextPageToken='second';
    } else if(url.pathname.endsWith('/me'))result={id:name,email:example(name)};
    else if(url.pathname.endsWith('/permissions'))result={data:[{permission:'user_friends',status:'granted'}]};
    else if(url.pathname.endsWith('/friends'))result={data:[{id:name==='Alice'?'Cara':'Alice'}]};
    else throw Error('Unexpected provider URL');
    return Response.json(result);
  };
  async function link(name,provider,as=name,fail=false){
    const path='/connections/'+provider;
    const {url}=await call(name,path+'/start','POST');
    const state=new URL(url).searchParams.get('state');
    const cb=base+path+'/callback?code='+as+'&state='+state;
    const first=await realFetch(cb);
    assert.equal(first.status,fail?400:200);
    assert.equal((await realFetch(cb)).status,400,'no state reuse');
    if(fail)return;
    const code=(await first.text()).match(/\b\d{8}\b/)[0];
    await call(name,path+'/confirm','POST',{code});
    await call(name,path+'/confirm','POST',{code},400);
  }
  assert.deepEqual(await cards(),[]);
  await link('Alice','google','Bob',true);
  await link('Other','google','Other',true);
  await link('Alice','google');
  assert.deepEqual(await cards(),[]);
  await link('Bob','google');
  assert.deepEqual(await cards(),['Bob']);
  assert.deepEqual(await cards('Bob'),[],'Google match is directional');
  await link('Alice','facebook');
  await link('Cara','facebook');
  assert.deepEqual(await cards(),['Bob','Cara']);
  await store.UserModel.updateOne({_id:users.Bob.id},{$set:{discoverable:false}});
  assert.deepEqual(await cards(),['Cara']);
  await store.UserModel.updateOne({_id:users.Cara.id},{$addToSet:{blocked:users.Alice.id}});
  assert.deepEqual(await cards(),[]);
  await store.UserModel.updateOne({_id:users.Cara.id},{$pull:{blocked:users.Alice.id}});
  await call('Cara','/connections/facebook','DELETE');
  assert.deepEqual(await cards(),[]);
  await store.UserModel.updateOne({_id:users.Bob.id},{$set:{discoverable:true}});
  assert.deepEqual(await cards(),['Bob']);
  await mongoose.model('DiscoveryLink').updateMany({provider:'google'},{$set:{expires:new Date(0)}});
  assert.deepEqual(await cards(),[]);
  assert.ok((await call('Alice','?q=Bob')).people.some(p=>p.username==='Bob'));
  console.log('Connections integration passed: Google pagination, email checks, Facebook friends, privacy, unlink, expiry, replay and direct search.');
}
run().catch(e=>{console.error(e.message);process.exitCode=1}).finally(async()=>{
  global.fetch=realFetch;
  if(server)server.close();
  await mongoose.disconnect();
  if(mongo)await mongo.stop();
});
