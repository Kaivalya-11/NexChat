const crypto = require('node:crypto');
const mongoose = require('mongoose');
const router = require('express').Router();
const { authMiddleware } = require('../middleware/auth');
const { providers, config, authorize, sync, fingerprint, normalize } = require('../discoveryProviders');

const lifetime = 24 * 60 * 60 * 1000;
const temporary = 10 * 60 * 1000;
const fields = {
  user: {type:mongoose.Schema.Types.ObjectId, required:true},
  provider: {type:String,enum:providers,required:true},
  expires: {type:Date,expires:0,required:true},
  emailKey: String, identity:String, matches:[String]
};
const linkSchema = new mongoose.Schema(fields);
linkSchema.index({user:1,provider:1},{unique:true});
linkSchema.index({provider:1,identity:1},{unique:true});
const Link = mongoose.model('DiscoveryLink',linkSchema);
const flowSchema = new mongoose.Schema({...fields,state:String,proof:String,stage:String});
flowSchema.index({user:1,provider:1},{unique:true});
flowSchema.index({state:1},{unique:true});
const Flow = mongoose.model('DiscoveryFlow',flowSchema);
const emailKey = email => fingerprint('account',normalize(email));
const fresh = () => ({$gt:new Date()});
router.use((req,res,next)=>{
  res.set({'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});
  next();
});

router.get('/:provider/callback',async(req,res)=>{
  const provider=req.params.provider, cfg=config(provider);
  res.type('text');
  if (!cfg || typeof req.query.state!=='string' || !/^[a-f0-9]{64}$/.test(req.query.state))
    return res.status(400).send('Invalid request. Start again in NexChat.');
  const pending=await Flow.findOneAndUpdate({provider,state:req.query.state,stage:'start',expires:fresh()},
    {$set:{stage:'syncing'}});
  if (!pending) return res.status(400).send('This link expired or was already used. Start again in NexChat.');
  try {
    if (typeof req.query.code!=='string' || !req.query.code) throw Error('Cancelled');
    const account=await mongoose.model('User').findById(pending.user).select('email').lean();
    if (!account || emailKey(account.email)!==pending.emailKey) throw Error('Changed account');
    const result=await sync(provider,req.query.code,account.email,{...cfg,state:pending.state});
    const proof=String(crypto.randomInt(10000000,100000000));
    const saved=await Flow.updateOne({_id:pending._id,stage:'syncing',expires:fresh()},
      {$set:{...result,stage:'ready',proof:fingerprint(pending.state,proof)}});
    if (!saved.modifiedCount) throw Error('Cancelled');
    res.send('NexChat connection code: '+proof+'\n\nReturn to Discover and enter this code to finish. Do not share it.');
  } catch {
    await Flow.deleteOne({_id:pending._id});
    res.status(400).send('Connection not completed. Check your account and permissions and try again in Discover.');
  }
});

router.use(authMiddleware);
router.post('/:provider/start',async(req,res)=>{
  const provider=req.params.provider,cfg=config(provider);
  if (!cfg) return res.status(503).json({error:'This provider is not configured.'});
  const state=crypto.randomBytes(32).toString('hex');
  const key={user:req.user.id,provider};
  await Flow.findOneAndReplace(key,{...key,state,emailKey:emailKey(req.user.email),
    stage:'start',expires:new Date(Date.now()+temporary)},{upsert:true});
  res.json({url:authorize(provider,state,cfg)});
});

router.post('/:provider/confirm',async(req,res)=>{
  const provider=req.params.provider;
  if (!config(provider)) return res.status(503).json({error:'Provider unavailable.'});
  const key={provider,user:req.user.id};
  const code=req.body?.code;
  const invalid=()=>res.status(400).json({error:'Invalid or expired code. Start the connection again.'});
  if (typeof code!=='string'||! /^\d{8}$/.test(code)) return invalid();
  const flow=await Flow.findOneAndDelete({...key,stage:'ready',expires:fresh(),emailKey:emailKey(req.user.email)});
  if (!flow || flow.proof!==fingerprint(flow.state,code)) return invalid();
  try {
    await Link.deleteMany({provider,identity:flow.identity,expires:{$lte:new Date()}});
    await Link.findOneAndReplace(key,{...key,emailKey:flow.emailKey,identity:flow.identity,
      matches:flow.matches,expires:new Date(Date.now()+lifetime)},{upsert:true});
    res.json({connected:true});
  } catch (e) {
    if (e.code===11000) return res.status(409).json({error:'This account is already linked. Disconnect it first.'});
    throw e;
  }
});

router.delete('/:provider',async(req,res)=>{
  if (!providers.includes(req.params.provider)) return res.sendStatus(404);
  const key={user:req.user.id,provider:req.params.provider};
  await Flow.deleteOne(key);
  await Link.deleteOne(key);
  res.json({connected:false});
});
router.use((err,req,res,next)=>res.status(500).json({error:'Unable to update connections. Try again.'}));

async function recommendations(user) {
  const available=providers.filter(p=>config(p));
  const own=await Link.find({user:user._id,provider:{$in:available},expires:fresh()}).lean();
  const links=own.filter(row=>row.emailKey===emailKey(user.email));
  const connected=links.map(row=>row.provider);
  const ids=new Set();
  for (const link of links) {
    if (!link.matches.length) continue;
    const filter={provider:link.provider,identity:{$in:link.matches},expires:fresh(),user:{$ne:user._id}};
    if (link.provider==='facebook' || link.provider==='x') filter.matches=link.identity;
    const rows=await Link.find(filter).select('user').lean();
    for (const row of rows) ids.add(String(row.user));
  }
  return {ids:[...ids],available,connected};
}
module.exports={router,recommendations};
