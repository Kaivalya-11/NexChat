import React, {useState} from 'react';
import {RiFacebookCircleFill, RiGoogleFill} from 'react-icons/ri';
import {social} from '../../client/src/services/api';

const services = [
  ['facebook','Facebook', RiFacebookCircleFill,'Friends who also connect Facebook'],
  ['google','Google Contacts', RiGoogleFill,'People saved in your Google Contacts'],
];

export default function Connections({token,discovery,refresh,back}) {
  const [pending,setPending]=useState('');
  const [code,setCode]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');

  async function perform(provider,action) {
    if(busy)return;
    setError('');
    setBusy(true);
    try {
      const result=await social(token,'/connections/'+provider+(action?'/'+action:''),
        action?'POST':'DELETE',action==='confirm'?{code}:undefined);
      if(action==='start'){
        const url=new URL(result.url);
        const origin=provider==='google'?'https://accounts.google.com':'https://www.facebook.com';
        if(url.origin!==origin)throw Error('Unable to open provider.');
        setCode('');
        setPending(provider);
        window.open(url.href,'_blank','noopener,noreferrer');
      } else refresh();
    } catch(e) {
      setError(e.message);
      if(action==='confirm')setPending('');
    } finally {setBusy(false);}
  }
  return <section className="nc-connections" aria-label="Discover connections">
    <h2>Connect your accounts</h2>
    <p>Use your NexChat signup email. Only people who also link the same service can appear. They may see you too.</p>
    {services.map(([id,name,Icon,description])=>{
      const linked=discovery.connected.includes(id);
      const enabled=discovery.available.includes(id);
      return <article key={id}>
        <h3><Icon aria-hidden="true" size={22}/>{name}</h3>
        <p>{enabled?description:'Not configured on this server yet.'}</p>
        {pending===id ? <form onSubmit={e=>{e.preventDefault();perform(id,'confirm');}}>
          <label>Enter the 8-digit code from your browser
            <input inputMode="numeric" autoComplete="off" required maxLength={8} pattern="[0-9]{8}"
              value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,8))}/>
          </label>
          <button className="nc-primary" disabled={busy || code.length!==8}>Confirm connection</button>
          <button type="button" disabled={busy} onClick={()=>{setPending('');setCode('');}}>Cancel</button>
        </form> : enabled && !pending && <div>
          <button disabled={busy} aria-label={(linked?'Refresh ':'Connect ')+name}
            onClick={()=>perform(id,'start')}>{linked?'Refresh':'Connect'}</button>
          {linked && <button disabled={busy} aria-label={'Disconnect '+name} onClick={()=>perform(id,'')}>Disconnect</button>}
        </div>}
      </article>;
    })}
    {error && <p role="alert">{error}</p>}
    <p>Linked matches expire after 24 hours. Refresh to update them. NexChat stores coded matches, not your contact list or access tokens.</p>
    <button disabled={busy} onClick={back}>Back to Discover</button>
  </section>;
}
