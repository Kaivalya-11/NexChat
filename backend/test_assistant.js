const assert = require('node:assert/strict');
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const mongoose = require('mongoose');
const express = require('express');
const store = require('./store');
const { generateToken } = require('./middleware/auth');
const app = express();
app.use(express.json());
app.use('/api/assistant', require('./routes/assistant'));
let last, fail = false;
app.post('/v1/chat/completions', (req, res) => {
  last = req.body;
  if (fail) return res.sendStatus(500);
  res.json({ choices: [{ message: { content: 'Test reply' } }] });
});
async function run() {
  const mongo = await MongoMemoryServer.create();
  const server = app.listen(0, '127.0.0.1');
  try {
    await mongoose.connect(mongo.getUri());
    const base = 'http://127.0.0.1:' + server.address().port;
    delete process.env.AI_API_KEY;
    delete process.env.AI_MODEL;
    process.env.AI_BASE_URL = base + '/v1';
    const [a,b] = await Promise.all(['Alpha','Beta'].map(async username =>
      generateToken(await store.createUser({ username, email: username+'@example.test', password:'fixture' }))));
    async function call(token, method='GET', body, status=200) {
      const response = await fetch(base+'/api/assistant'+(method==='PUT'?'/memory':''), {
        method, headers: { Authorization:'Bearer '+token,'Content-Type':'application/json' },
        body:JSON.stringify(body),
      });
      const result = await response.json();
      assert.equal(response.status,status,JSON.stringify(result));
      return result;
    }
    await call('invalid','GET',undefined,401);
    await call(a,'POST',{prompt:'Hello'},503);
    process.env.AI_MODEL='test';
    await call(a,'POST',{prompt:' '},400);
    await call(a,'PUT',{memory:'Use metric units'});
    assert.equal((await call(a,'POST',{prompt:'Hello'})).turns[0].reply,'Test reply');
    assert.match(last.messages[1].content,/metric/);
    await call(a,'POST',{prompt:'Next'});
    assert.equal(last.messages.at(-2).content,'Test reply');
    assert.deepEqual((await call(b)).turns,[]);
    assert.equal((await call(b)).memory,'');
    fail=true;
    await call(a,'POST',{prompt:'Failure'},502);
    assert.equal((await call(a)).turns.length,2);
    assert.equal((await call(a,'DELETE')).memory,'Use metric units');
    assert.deepEqual((await call(a)).turns,[]);
    assert.equal((await call(a,'PUT',{memory:''})).memory,'');
    console.log('Assistant authentication, isolation, context, errors, memory and clear passed');
  } finally {
    server.close();
    await mongoose.disconnect();
    await mongo.stop();
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
