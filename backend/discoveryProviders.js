const crypto = require('node:crypto');

const providers = ['google', 'facebook', 'instagram', 'x'];
const contactsScope = 'https://www.googleapis.com/auth/contacts.readonly';
const normalize = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
function fingerprint(kind, value) {
  return crypto.createHmac('sha256', process.env.DISCOVERY_MATCH_KEY)
    .update(kind + ':' + value).digest('hex');
}

function config(provider) {
  if (!providers.includes(provider)) return null;
  const base = process.env.DISCOVERY_PUBLIC_ORIGIN || '';
  if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(base) || (process.env.DISCOVERY_MATCH_KEY || '').length < 32) return null;
  const prefix = provider.toUpperCase() + (['google','x'].includes(provider) ? '_CLIENT_' : '_APP_');
  const client = process.env[prefix+'ID'];
  const secret = process.env[prefix+'SECRET'];
  const version = process.env[provider.toUpperCase()+'_GRAPH_VERSION'];
  if (!client || !secret || (['facebook','instagram'].includes(provider) && !/^v[0-9]+[.][0-9]+$/.test(version))) return null;
  const configId = provider==='instagram' ? process.env.INSTAGRAM_CONFIG_ID : undefined;
  if (provider==='instagram' && !/^[0-9]+$/.test(configId)) return null;
  return {client, secret, version, configId, redirect: base + '/api/social/connections/' + provider + '/callback'};
}

function authorize(provider, state, cfg) {
  if (provider==='instagram') {
    const url = new URL('https://www.facebook.com/'+cfg.version+'/dialog/oauth');
    url.search = new URLSearchParams({client_id:cfg.client,config_id:cfg.configId,
      redirect_uri:cfg.redirect,response_type:'code',state});
    return url.href;
  }
  if (provider==='x') {
    const url = new URL('https://x.com/i/oauth2/authorize');
    url.search = new URLSearchParams({client_id:cfg.client,redirect_uri:cfg.redirect,response_type:'code',state,
      scope:'tweet.read users.read follows.read',code_challenge_method:'S256',
      code_challenge:crypto.createHash('sha256').update(fingerprint('x-pkce',state)).digest('base64url')});
    return url.href;
  }
  const google = provider === 'google';
  const url = new URL(google ? 'https://accounts.google.com/o/oauth2/v2/auth' :
    'https://www.facebook.com/' + cfg.version + '/dialog/oauth');
  url.search = new URLSearchParams({client_id:cfg.client, redirect_uri:cfg.redirect,
    response_type:'code', state, scope:google ? 'openid email ' + contactsScope : 'email,user_friends'});
  if (google) url.searchParams.set('prompt', 'select_account');
  return url.href;
}

async function request(url, options) {
  const response = await fetch(url, {...options, redirect:'error', signal:AbortSignal.timeout(12000)});
  if (!response.ok) {
    const path = new URL(url).pathname;
    const step = options.method==='POST' ? 'token' : path.endsWith('/following') ? 'following' :
      path.endsWith('/connections') ? 'contacts' : 'profile';
    // Never log the provider response, query, account ID or token.
    console.warn('[connections]',new URL(url).hostname,step,response.status);
    throw Object.assign(Error('Provider request failed'), {step,status:response.status});
  }
  return response.json();
}

// Only opaque, provider-specific matching values leave this module. Never store OAuth tokens.
async function sync(provider, code, expectedEmail, cfg, http=request) {
  if (provider==='x') {
    const auth = Buffer.from(cfg.client+':'+cfg.secret).toString('base64');
    const token = await http('https://api.x.com/2/oauth2/token',{method:'POST',
      headers:{Authorization:'Basic '+auth},body:new URLSearchParams({code,redirect_uri:cfg.redirect,
        grant_type:'authorization_code',code_verifier:fingerprint('x-pkce',cfg.state)})});
    if (!token.access_token) throw Error('No access');
    const read = path => http('https://api.x.com/2/users/'+path,{headers:{Authorization:'Bearer '+token.access_token}});
    const {data:me} = await read('me');
    if (!me?.id) throw Error('Missing X identity');
    const matches = new Set();
    const params = new URLSearchParams({max_results:'1000'});
    for (let page=0;page<20;page++) {
      let result;
      try {
        result = await read(encodeURIComponent(me.id)+'/following?'+params);
      } catch (error) {
        // Identity was verified. Do not use incomplete follow lists for matching.
        if (error.step==='following' && [402,403,429].includes(error.status)) {
          return {identity:fingerprint(provider,me.id),matches:[],limited:true};
        }
        throw error;
      }
      if (result.errors?.length || !result.meta) throw Error('Incomplete following list');
      for (const person of result.data || []) if (person.id) matches.add(fingerprint(provider,person.id));
      if (!result.meta.next_token) return {identity:fingerprint(provider,me.id),matches:[...matches]};
      params.set('pagination_token',result.meta.next_token);
    }
    throw Error('Sync incomplete');
  }
  const google = provider === 'google';
  const graph = 'https://graph.facebook.com/' + cfg.version;
  const token = await http(google ? 'https://oauth2.googleapis.com/token' : graph + '/oauth/access_token',
    {method:'POST',body:new URLSearchParams({client_id:cfg.client,client_secret:cfg.secret,
      redirect_uri:cfg.redirect,grant_type:'authorization_code',code})});
  if (!token.access_token) throw Error('No access');
  const get = url => http(url,{headers:{Authorization:'Bearer ' + token.access_token}});
  if (provider==='instagram') {
    // /me is the system user. Link only the Instagram asset selected by the user.
    const accounts = await get(graph+'/me/assigned_instagram_accounts?fields=id&limit=2');
    if (!Array.isArray(accounts.data) || accounts.data.length!==1 || accounts.paging?.next ||
        !/^[0-9]+$/.test(accounts.data[0]?.id)) throw Error('Select one Instagram account');
    return {identity:fingerprint(provider,accounts.data[0].id),matches:[]};
  }
  const me = await get(google ? 'https://openidconnect.googleapis.com/v1/userinfo' : graph + '/me?fields=id,email');
  const email = normalize(me.email);
  if (!email || !email.includes('@') || email !== normalize(expectedEmail) ||
      (google ? !me.sub || me.email_verified !== true : !me.id)) throw Error('Account mismatch');
  if (!google) {
    const permissions = await get(graph + '/me/permissions');
    if (!permissions.data?.some(p=>p.permission==='user_friends' && p.status==='granted')) throw Error('Permission missing');
  }
  const matches = new Set();
  let cursor;
  for (let page=0;page<20;page++) {
    const url = new URL(google ? 'https://people.googleapis.com/v1/people/me/connections' : graph + '/me/friends');
    url.search = new URLSearchParams(google ? {personFields:'emailAddresses',pageSize:'1000',sources:'READ_SOURCE_TYPE_CONTACT'} :
      {fields:'id',limit:'500'});
    if (cursor) url.searchParams.set(google?'pageToken':'after',cursor);
    const data = await get(url.href);
    if (google) {
      for (const person of data.connections || []) for (const entry of person.emailAddresses || []) {
        const address = normalize(entry.value);
        if (address.includes('@') && address!==email) matches.add(fingerprint(provider,address));
      }
      cursor = data.nextPageToken;
    } else {
      for (const friend of data.data) if (friend.id) matches.add(fingerprint(provider,friend.id));
      cursor = data.paging?.next ? data.paging.cursors?.after : null;
      if (data.paging?.next && !cursor) throw Error('Missing cursor');
    }
    if (matches.size>25000) throw Error('Sync limit');
    if (!cursor) return {identity:fingerprint(provider,google?email:me.id), matches:[...matches]};
  }
  throw Error('Sync incomplete');
}
module.exports = {providers, normalize, fingerprint, config, authorize, sync};
