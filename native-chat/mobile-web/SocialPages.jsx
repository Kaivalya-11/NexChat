import React from 'react';
import { RiAddLine, RiCommunityLine, RiGlobalLine, RiMailLine } from 'react-icons/ri';

function CirclesIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="6" r="3"/><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/>
  </svg>;
}

const states = {
  joined: [RiCommunityLine, '', 'You haven’t joined any communities yet. Create one or scan a QR invite.'],
  public: [RiGlobalLine, 'No other public communities found.'],
  circles: [CirclesIcon, 'No circle updates yet.', 'When friends add you to a circle, their updates will show up here.'],
  requests: [RiMailLine, 'No pending introductions.'],
};

export function EmptyState({ kind }) {
  const [Icon, title, hint] = states[kind];
  return <div className={'nc-empty nc-' + kind}>
    <span aria-hidden="true"><Icon size={21}/></span>
    {title && <div>{title}</div>}
    {hint && <small>{hint}</small>}
  </div>;
}

export function CreateLabel({ item }) {
  return <><RiAddLine aria-hidden="true" size={17}/>Create {item}</>;
}

export function RequestInfo({ request }) {
  const { user, incoming, intro } = request;
  const name = user.displayName || user.username || user.handle || 'NexChat user';
  return <>
    <div className="nc-request-head">
      <span aria-hidden="true">{Array.from(name)[0].toUpperCase()}</span>
      <div><strong>{incoming ? 'From' : 'To'} {name}</strong><small>Pending invitation</small></div>
      <small className="nc-badge">{incoming ? 'Received' : 'Sent'}</small>
    </div>
    {intro && <div className="nc-intro">{intro}</div>}
  </>;
}
