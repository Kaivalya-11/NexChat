import React, {useEffect, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {RiMenuLine, RiMessage3Line, RiUserHeartLine, RiCommunityLine, RiGroupLine, RiMailLine,
  RiSearchLine, RiMoreLine, RiCameraLine, RiCompass3Line, RiCloseLine, RiArrowDownSLine, RiAddLine} from 'react-icons/ri';
import {useChat} from '../../client/src/context/ChatContext';
import {useAuth} from '../../client/src/context/AuthContext';
import {useSocket} from '../../client/src/context/SocketContext';
import * as api from '../../client/src/services/api';
import {openSocial} from '../../client/src/components/Social/SocialHub';
import Discover from './Discover';
import logo from '../assets/new nexchat-icon.png';

/** @type {Array<[string, typeof RiMessage3Line]>} */
const items = [
  ['Messages', RiMessage3Line], ['Friends', RiUserHeartLine], ['Communities', RiCommunityLine],
  ['Circles', RiGroupLine], ['Requests', RiMailLine]
];

export const nameOf = person => person.displayName || person.username || person.handle || '?';
export function Avatar({person, size=40, presence=null}) {
  return <span className="nc-avatar" style={{width:size,height:size,fontSize:size*.39}}>
    {person.avatar ? <img src={person.avatar} alt=""/> : Array.from(nameOf(person))[0]?.toUpperCase()}
    {presence && <i aria-label={presence} data-status={presence}/>}
  </span>;
}

// Keep the last edge and relative height across workspace remounts.
let dockPosition = null;
function useDockDrag(enabled) {
  const gesture = React.useRef(null);
  const moved = React.useRef(false);
  const [position, setPosition] = useState(dockPosition);
  useEffect(() => {
    if (!enabled) gesture.current = null;
  }, [enabled]);
  if (!enabled) return {};

  function finish(event) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    gesture.current = null;
    if (!moved.current) return;
    if (event.type === 'pointerup') {
      dockPosition = {right: drag.right, height: drag.height};
    }
    setPosition(dockPosition);
  }
  return {
    'data-edge': position?.right ? 'right' : 'left',
    style: position && {
      left: position.x ?? (position.right ? 'auto' : 12),
      right: position.x == null && position.right ? 12 : 'auto',
      top: `calc(${position.height * 100}% + ${8 - 16 * position.height}px)`,
      translate: `0 -${position.height * 100}%`
    },
    onPointerDown(event) {
      if (event.button !== 0 || event.isPrimary === false || gesture.current) return;
      const nav = event.currentTarget;
      const box = nav.getBoundingClientRect();
      const bounds = nav.offsetParent.getBoundingClientRect();
      moved.current = false;
      gesture.current = {id:event.pointerId, x:event.clientX, y:event.clientY, box, bounds};
      // Capture on the button so an ordinary tap still activates it.
      (event.target.closest('button') || nav).setPointerCapture(event.pointerId);
    },
    onPointerMove(event) {
      const drag = gesture.current;
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!moved.current && Math.hypot(dx,dy) < 8) return;
      moved.current = true;
      const {box,bounds} = drag;
      const travel = bounds.width - box.width;
      const x = Math.max(12, Math.min(travel - 12, box.left - bounds.left + dx));
      const y = box.top - bounds.top + dy - 8;
      drag.height = Math.max(0, Math.min(1, y / Math.max(1, bounds.height - box.height - 16)));
      drag.right = x > travel / 2;
      setPosition({x, right:drag.right, height:drag.height});
    },
    onPointerUp:finish, onPointerCancel:finish, onLostPointerCapture:finish,
    onClickCapture(event) {
      if (moved.current && event.detail) {
        event.stopPropagation();
        event.preventDefault();
      }
    }
  };
}

export default function Dock({page, open, setOpen, go, bottom=false, more, socialTab, selectTab}) {
  const drag = useDockDrag(!bottom && open);
  const trigger = React.useRef(null);
  const current = socialTab || (page === 'friends' ? 'Friends' : 'Messages');
  function activate(label) {
    if (socialTab) {
      if (label === socialTab) return;
      if (label !== 'Messages' && label !== 'Friends') return selectTab(label);
      selectTab('');
    } else setOpen(false);
    if (!bottom) trigger.current?.focus();
    if (label === 'Messages') return page==='home' && !bottom ? more() : go('home');
    if (label === 'Friends') return go('friends');
    openSocial(label);
  }
  return <>
    {!bottom && <button ref={trigger} type="button" className="dock-trigger" aria-label="Toggle navigation sidebar"
      aria-expanded={open} aria-controls="chat-dock" onClick={() => setOpen(!open)}>
      <RiMenuLine size={23}/>
    </button>}
    {open && !bottom && <div className="dock-dismiss" onClick={() => setOpen(false)}/>}
    <nav {...drag} id={socialTab ? 'social-dock' : 'chat-dock'} hidden={!bottom && !open} className={'sidebar-pill nc-glass '+(bottom?'nc-bottom':'nc-left')} aria-label="Chat navigation">
      {items.map(([label,Icon]) => <button type="button" key={label} aria-label={'Open '+label}
        aria-current={label===current && page!=='discover' && page!=='profile' ? 'page' : undefined}
        className="sidebar-item" onClick={() => activate(label)}>
        <Icon size={22}/><span aria-hidden="true">{label}</span>
      </button>)}
    </nav>
  </>;
}


// Three identical periods keep the blurred edges offscreen throughout the loop.
function GlowWave({duration, reverse=false}) {
  const period = -100 / 3 + '%';
  const from = reverse ? '0%' : period;
  const to = reverse ? period : '0%';
  return <motion.div initial={{x:from}} animate={{x:[from,to]}}
    transition={{duration, repeat:Infinity, ease:'linear'}}>
    <svg viewBox="0 0 300 100" preserveAspectRatio="none">
      <path d="M0 48
        c 16 -31 34 -31 50 0 s 34 31 50 0
        s 34 -31 50 0 s 34 31 50 0
        s 34 -31 50 0 s 34 31 50 0"/>
    </svg>
  </motion.div>;
}

function HomeGlow() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <div className="nc-glow" aria-hidden="true">
    <GlowWave duration={7}/>
    <GlowWave duration={11} reverse/>
  </div>;
}

export function Workspace(props) {
  const {page, go, more} = props;
  const {user, token} = useAuth();
  const {channels, channelsReady} = useChat();
  const {socket} = useSocket();
  const [pending,setPending] = useState([]);
  const [social,setSocial] = useState({joined:[],circles:[],shared:[]});
  useEffect(() => {
    let version=0;
    const refresh=async()=>{
      const request=++version;
      try {
        const data=await api.social(token,'?q=');
        if(request!==version)return;
        const {joined=[],circles=[],shared=[]}=data;
        setSocial({joined,circles,shared});
        // Older servers can send a request with only the peer ID and handle.
        setPending(previous=>{
          const people=new Map([...previous.map(r=>r.user),...data.people].map(p=>[p.id,p]));
          return data.requests.map(r=>{
            const known=people.get(r.user.id);
            return known && !r.user.username && !r.user.displayName ? {...r,user:known} : r;
          });
        });
      } catch { /* Keep the last known requests while reconnecting. */ }
    };
    refresh();
    socket?.on('social-change',refresh);
    socket?.on('connect',refresh);
    window.addEventListener('focus',refresh);
    return ()=>{
      version++;
      socket?.off('social-change',refresh);
      socket?.off('connect',refresh);
      window.removeEventListener('focus',refresh);
    };
  },[token,socket]);
  const active=channels.filter(c=>!c.isArchived);
  const chat=page==='home' && !!(active.length || pending.length || social.shared.length || social.circles.length);
  const discover=<button className="nc-primary nc-discover" onClick={()=>go('discover')}>Discover</button>;
  if(!channelsReady && page==='home') return <p role="status">Loading conversations…</p>;
  return <div className={page==='home' && !chat ? 'nc-shell nx-home' : 'nc-shell'}>
    {page==='home' && !chat && <HomeGlow/>}
    {chat ? <Dock {...props} bottom/> : <header className={page==='profile'?'nc-header':'nc-header nc-brand-bar'}>
      <Dock {...props}/>
      {page!=='profile' && <><h1><span>Nex</span>Chat</h1>
        <button aria-label="Your Profile" onClick={()=>go('profile')}><Avatar person={user}/></button></>}
    </header>}
    <section key={chat?'chat':page} className="nc-page">
      {chat ? <Inbox channels={active} pending={pending} social={social} go={go} more={more}/> :
       page==='profile' ? <Profile done={()=>go('home')}/> :
       page==='discover' ? <Discover go={go} onSent={(person,intro)=>{
         setPending(old=>[{user:person,intro},...old.filter(r=>r.user.id!==person.id)]);
         go('home');
       }}/> :
       page==='friends' ? <Friends discover={discover}/> :
       <><div className="nc-center nc-welcome">
         <img src={logo} alt="NexChat" width="180" height="170"/>
         <h2>Welcome {nameOf(user)}</h2>
       </div>{discover}</>}
    </section>
  </div>;
}

const primaryFilters=['All','Direct Messages','Channels'];
const moreFilters=['Communities','Circles','Requests'];

function InboxFilters({filter,onSelect}) {
  const [expanded,setExpanded]=useState(false);
  const group=React.useRef(null);
  const trigger=React.useRef(null);
  const secondary=moreFilters.includes(filter);
  useEffect(()=>{
    if(!expanded)return;
    group.current.querySelector('#nc-filter-options').scrollIntoView({block:'nearest'});
    const closeOutside=e=>{
      if(!group.current?.contains(e.target))setExpanded(false);
    };
    const dismiss=e=>{
      if(e.type==='keydown' && e.key!=='Escape')return;
      e.stopImmediatePropagation();
      setExpanded(false);
      trigger.current?.focus({preventScroll:true});
    };
    document.addEventListener('pointerdown',closeOutside,true);
    document.addEventListener('focusin',closeOutside);
    window.addEventListener('keydown',dismiss,true);
    window.addEventListener('mobile-back',dismiss,true);
    return ()=>{
      document.removeEventListener('pointerdown',closeOutside,true);
      document.removeEventListener('focusin',closeOutside);
      window.removeEventListener('keydown',dismiss,true);
      window.removeEventListener('mobile-back',dismiss,true);
    };
  },[expanded]);
  const option=label=><button key={label} aria-label={'Filter by '+label}
    aria-pressed={filter===label} onClick={()=>{
      onSelect(label);
      setExpanded(false);
      if(moreFilters.includes(label))trigger.current?.focus({preventScroll:true});
    }}>{label}</button>;
  return <div ref={group} className="nc-inbox-filters" role="group" aria-label="Filter messages">
    {primaryFilters.map(option)}
    <button ref={trigger} className="nc-filter-toggle" data-active={secondary}
      aria-label="More message filters" aria-expanded={expanded} aria-controls="nc-filter-options"
      onClick={()=>setExpanded(!expanded)}><RiArrowDownSLine size={24}/></button>
    <div id="nc-filter-options" hidden={!expanded}>{moreFilters.map(option)}</div>
  </div>;
}

function Inbox({channels,pending,social,go,more}) {
  const {user}=useAuth();
  const {setActiveChannelId,unreadCounts}=useChat();
  const {onlineUsers}=useSocket();
  const [query,setQuery]=useState(null);
  const [filter,setFilter]=useState('All');
  const joined=new Set(social.joined.map(room=>room.id));
  const circleMembers=new Set(social.circles.flatMap(circle=>circle.members));
  const rows=channels.map(c=>{
    const id=c.members.find(m=>m!==user.id);
    const peer=c.peer || {username:c.isGroup?c.name:c.name.replace(/^DM: /,'').split(' & ').find(n=>n!==user.username),avatar:c.avatar};
    const msg=c.lastMessage;
    const preview=msg ? (msg.isRestricted ? 'Message removed' : msg.type && msg.type!=='text' ? msg.type : msg.content || 'Attachment') : c.description || 'Start a conversation';
    const section=!c.isGroup ? 'Direct Messages' :
      (c.community || joined.has(c.id)) ? 'Communities' : 'Channels';
    return {c,peer,preview,section,inCircle:!c.isGroup && circleMembers.has(id),presence:!c.isGroup && onlineUsers.get(id)?.status};
  }).sort((a,b)=>Date.parse(b.c.lastMessage?.createdAt || b.c.updatedAt)-Date.parse(a.c.lastMessage?.createdAt || a.c.updatedAt));
  const matches=text=>text.toLowerCase().includes((query||'').trim().toLowerCase());
  const includesSection=section=>filter==='All' || filter===section;
  const visible=rows.filter(r=>(includesSection(r.section) || (filter==='Circles' && r.inCircle))
    && matches(nameOf(r.peer)+' '+r.preview));
  const requests=includesSection('Requests') ? pending.filter(r=>matches(nameOf(r.user)+' '+(r.intro||''))) : [];
  const updates=includesSection('Circles') ? social.shared.filter(s=>matches(nameOf(s.user)+' '+s.status)) : [];
  return <>
    <header className="nc-chat-title"><h1>Chat</h1>
      <button aria-label="Search conversations" onClick={()=>setQuery(query===null?'':null)}>{query===null?<RiSearchLine/>:<RiCloseLine/>}</button>
      <button aria-label="Open settings" onClick={more}><RiMoreLine/></button>
    </header>
    {query!==null && <input autoFocus aria-label="Find conversations" placeholder="Search chats" value={query} onChange={e=>setQuery(e.target.value)}/>}
    <div className="nc-list nc-inbox">
      {query===null && <div className="nc-stories">
        <button onClick={()=>go('discover')}><span className="nc-explore"><RiCompass3Line size={28}/></span><small>Discover</small></button>
        <span className="nc-own-story">
          <span className="nc-story-photo">
            <Avatar person={{avatar:user.avatar,username:user.username}} size={60}/>
            <i aria-hidden="true"><RiAddLine size={14}/></i>
          </span>
          <small>Your story</small>
        </span>
        {rows.filter(r=>!r.c.isGroup).map(({c,peer,presence})=><button key={c.id} onClick={()=>setActiveChannelId(c.id)}>
          <Avatar person={peer} size={60} presence={presence||'offline'}/><small>{nameOf(peer)}</small>
        </button>)}
      </div>}
      <h2>Messages{moreFilters.includes(filter) && <small> · {filter}</small>}</h2>
      <InboxFilters filter={filter} onSelect={setFilter}/>
      <div key={filter} className="nc-filter-results">
      {requests.map(r=><button key={r.user.id} className="nc-row" onClick={()=>openSocial('Requests')}>
        <Avatar person={r.user} size={52}/><span><b>{nameOf(r.user)}</b><small>{r.incoming?'Chat request':'Request sent'} · {r.intro}</small></span>
      </button>)}
      {visible.map(({c,peer,preview})=><button key={c.id} className="nc-row" onClick={()=>setActiveChannelId(c.id)}>
        <Avatar person={peer} size={52}/><span><b>{nameOf(peer)}</b><small>{preview}</small></span>
        {!!unreadCounts[c.id] && <strong>{unreadCounts[c.id]}</strong>}
      </button>)}
      {updates.map(s=><button key={s.id} className="nc-row" onClick={()=>openSocial('Circles')}>
        <Avatar person={s.user} size={52}/><span><b>{nameOf(s.user)}</b><small>Circle update · {s.status}</small></span>
      </button>)}
      {!visible.length && !requests.length && !updates.length && <p className="nc-inbox-empty">
        {query?.trim()?'No matching conversations':filter==='Circles'?'No circle chats or updates yet':filter==='All'?'No conversations yet':'No '+filter.toLowerCase()+' yet'}
      </p>}
      </div>
    </div>
  </>;
}

function Profile({done}) {
  const {token,user,updateProfile}=useAuth();
  const {socket}=useSocket();
  const [draft,setDraft]=useState({displayName:nameOf(user),statusText:user.statusText||'',status:user.status||'online',avatar:user.avatar||''});
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const field=key=>({value:draft[key],onChange:e=>setDraft({...draft,[key]:e.target.value})});
  async function run(action){
    setBusy(true); setError('');
    try {await action();} catch(e){setError(e.message);} finally {setBusy(false);}
  }
  return <form className="nc-form" onSubmit={e=>{
    e.preventDefault();
    if(!busy) run(async()=>{
      await updateProfile({...draft,displayName:draft.displayName.trim()});
      socket?.emit('update-status',{status:draft.status,statusText:draft.statusText});
      done();
    });
  }}>
    <div className="nc-list">
      <h1>Your Profile</h1><p>Add a photo and a few details</p>
      <label className="nc-photo"><Avatar person={draft} size={128}/><RiCameraLine/>
        <input aria-label="Upload profile photo" type="file" accept="image/*" disabled={busy} onChange={e=>{
          const file=e.target.files?.[0];
          if(file) run(async()=>{
            const {url}=await api.uploadFile(token,file);
            setDraft(old=>({...old,avatar:url}));
          });
        }}/>
      </label>
      <label>Name<input required maxLength={60} {...field('displayName')}/></label>
      <label>Status Text<input maxLength={160} {...field('statusText')}/></label>
      <label>Presence Status<select {...field('status')}>
        <option value="online">Online</option><option value="away">Away</option>
        <option value="dnd">Do Not Disturb</option><option value="offline">Offline</option>
      </select></label>
    </div>
    {error && <p role="alert">{error}</p>}
    <button className="nc-primary" disabled={busy||!draft.displayName.trim()}>{busy?'Saving…':'Continue'}</button>
  </form>;
}

function Friends({discover}) {
  const {token}=useAuth();
  const {refreshChannels,setActiveChannelId}=useChat();
  const {socket}=useSocket();
  const [tab,setTab]=useState('All Friends');
  const [query,setQuery]=useState('');
  const [rows,setRows]=useState([]);
  const [unavailable,setUnavailable]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [version,reload]=React.useReducer(v=>v+1,0);
  useEffect(()=>{
    socket?.on('social-change',reload);
    window.addEventListener('focus',reload);
    return ()=>{
      socket?.off('social-change',reload);
      window.removeEventListener('focus',reload);
    };
  },[socket]);
  useEffect(()=>{
    let live=true;
    setRows(null);setError('');
    const timer=setTimeout(async()=>{
      try {
        let data;
        if(tab==='Requests'){
          const {incoming=[],outgoing=[]}=await api.getFriendRequests(token);
          data=[...incoming.map(r=>({...r,incoming:true})),...outgoing];
        } else {
          const users=tab==='All Friends'?await api.getFriends(token):query.trim()?await api.searchUsersForFriends(token,query.trim()):[];
          data=users.map(user=>({id:user.id,user}));
        }
        if(live){setRows(data);setUnavailable(null);}
      } catch(e){if(live)setError(e.message);}
    },query?250:0);
    return ()=>{live=false;clearTimeout(timer);};
  },[tab,token,query,version]);
  async function run(action){
    setBusy(true);setError('');
    try {await action();reload();} catch(e){setError(e.message);} finally {setBusy(false);}
  }
  async function startChat(id){
    setBusy(true);setError('');
    try {
      const channel=await api.getOrCreateDM(token,id);
      await refreshChannels();
      setActiveChannelId(channel.id || channel.channelId);
    } catch(e){
      if(e.message==='Direct messages unavailable.')setUnavailable(id);
      else if(e.code!=='REQUEST_REQUIRED')setError(e.message);
    } finally {setBusy(false);}
  }
  return <>
    <h1 className="nc-friends">Friends</h1>
    <div className="nc-tabs">{['All Friends','Requests','Add Friends'].map(t=>
      <button key={t} aria-pressed={tab===t} onClick={()=>{setTab(t);setQuery('');}}>{t}</button>)}</div>
    {tab==='Add Friends' && <input aria-label="Search people" placeholder="Search by username" value={query} onChange={e=>setQuery(e.target.value)}/>}
    {error && <p role="alert">{error}</p>}
    <div key={tab} className="nc-list nc-filter-results">
      {!rows && !error && <p>Loading…</p>}
      {rows?.length===0 && <div className="nc-center"><p>{tab==='All Friends'?"You haven't added any friends yet":tab==='Requests'?'No friend requests':query?'No matches':'Search for a friend or explore Discover'}</p></div>}
      {rows?.map(({id,user,incoming})=><div key={id} className="nc-row">
        <Avatar person={user}/><span><b>{nameOf(user)}</b><small>{user.statusText || user.username}</small></span>
        {tab==='Requests' ? incoming ? <>
          <button disabled={busy} onClick={()=>run(()=>api.acceptFriendRequest(token,id))}>Accept</button>
          <button disabled={busy} onClick={()=>run(()=>api.declineFriendRequest(token,id))}>Decline</button>
        </> : <small>Sent</small> : tab==='Add Friends' ?
          <button disabled={busy} onClick={()=>run(()=>api.sendFriendRequest(token,id))}>Add Friend</button> :
          <>
          {user.canChat===false || unavailable===id
            ? <small role="status">Chat unavailable</small>
            : <button disabled={busy} onClick={()=>startChat(id)}>Chat</button>}
          <button disabled={busy} onClick={()=>{if(confirm('Remove '+nameOf(user)+' from friends?'))run(()=>api.removeFriend(token,id));}}>Remove</button>
          </>}
      </div>)}
    </div>
    {discover}
  </>;
}
