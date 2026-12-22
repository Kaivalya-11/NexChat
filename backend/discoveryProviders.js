const crypto = require('node:crypto');

const providers = ['google', 'facebook'];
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
  const google = provider === 'google';
  const client = google ? process.env.GOOGLE_CLIENT_ID : process.env.FACEBOOK_APP_ID;
  const secret = google ? process.env.GOOGLE_CLIENT_SECRET : process.env.FACEBOOK_APP_SECRET;
  const version = process.env.FACEBOOK_GRAPH_VERSION;
  if (!client || !secret || (!google && !/^v\d+\.\d+$/.test(version))) return null;
  return {client, secret, version, redirect: base + '/api/social/connections/' + provider + '/callback'};
}

function authorize(provider, state, cfg) {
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
  if (!response.ok) throw Error('Provider request failed');
  return response.json();
}

// Only opaque, provider-specific matching values leave this module. Never store OAuth tokens.
async function sync(provider, code, expectedEmail, cfg, http=request) {
  const google = provider === 'google';
  const graph = 'https://graph.facebook.com/' + cfg.version;
  const token = await http(google ? 'https://oauth2.googleapis.com/token' : graph + '/oauth/access_token',
    {method:'POST',body:new URLSearchParams({client_id:cfg.client,client_secret:cfg.secret,
      redirect_uri:cfg.redirect,grant_type:'authorization_code',code})});
  if (!token.access_token) throw Error('No access');
  const get = url => http(url,{headers:{Authorization:'Bearer ' + token.access_token}});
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
