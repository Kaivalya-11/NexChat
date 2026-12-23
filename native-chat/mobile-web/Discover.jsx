import React, {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {RiShieldLine,RiUserAddLine,RiArrowLeftLine} from 'react-icons/ri';
import {animate,motion,useMotionValue,useReducedMotion,useTransform} from 'framer-motion';
import {useAuth} from '../../client/src/context/AuthContext';
import {useChat} from '../../client/src/context/ChatContext';
import * as api from '../../client/src/services/api';
import {Avatar,nameOf} from './Dock';
import Connections from './Connections';

const spring=/** @type {const} */ ({type:'spring',stiffness:350,damping:28});
export default function Discover({go,onSent}) {
  const {token}=useAuth();
  const {refreshChannels}=useChat();
  const [people,setPeople]=useState(null);
  const [discovery,setDiscovery]=useState(null);
  const [managing,setManaging]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [intro,setIntro]=useState("Hi! I'd like to chat.");
  const [round,restart]=React.useReducer(n=>n+1,0);
  const x=useMotionValue(0);
  const reduced=useReducedMotion();
  const gesture=useRef(null);
  const locked=useRef(false);
  const [options,setOptions]=useState(false);
  const rotation=useTransform(x,[-180,0,180],[-12,0,12]);
  const progress=useTransform(x,v=>Math.min(1,Math.abs(v)/150));
  const nextScale=useTransform(progress,[0,1],[.93,1]);
  const nextRotate=useTransform(progress,[0,1],[-5,0]);
  const nextShift=useTransform(progress,[0,1],['-6%','0%']);
  const rearRotate=useTransform(progress,[0,1],[5,-5]);
  const rearShift=useTransform(progress,[0,1],['6%','-6%']);
  const skipOpacity=useTransform(x,[-85,-12],[1,0]);
  const addOpacity=useTransform(x,[12,85],[0,1]);
  const active=people?.[0];
  const addable=active?.allowFriends && !active.friend && !active.requested;
  const request=active?.messaging==='request';
  const mounted=React.useRef(true);
  useEffect(()=>{
    const remove=e=>setPeople(old=>old?.filter(p=>p.id!==e.detail) ?? null);
    window.addEventListener('profile-blocked',remove);
    return ()=>window.removeEventListener('profile-blocked',remove);
  },[]);
  useLayoutEffect(()=>{
    gesture.current=null;
    x.jump(0);
    setOptions(false);
  },[active?.id,x]);
  useEffect(()=>{
    mounted.current=true;
    setError('');setPeople(null);setDiscovery(null);
    let live=true;
    api.social(token,'?recommend=connections').then(data=>{
      if(!live)return;
      if(data.discovery?.mode!=='connections')throw Error('Update the NexChat server to use connected recommendations.');
      setDiscovery(data.discovery);
      const pending=new Set(data.requests.map(r=>r.user.id));
      setPeople(data.discovery.connected.length ? data.people.filter(p=>!pending.has(p.id)) : []);
    }).catch(e=>{if(live){setError(e.message);setPeople([]);}});
    return ()=>{live=false;mounted.current=false;x.stop();};
  },[token,round,x]);
  function reset(){animate(x,0,reduced?{duration:0}:spring);}
  function start(e){
    if(locked.current||gesture.current||options||e.button!==0||e.target.closest('button'))return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current={id:e.pointerId,start:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,velocity:0,
      width:e.currentTarget.clientWidth || window.innerWidth*.8};
  }
  function drag(e){
    const g=gesture.current;
    if(!g||g.id!==e.pointerId)return;
    const delta=e.clientX-g.start;
    if(!g.horizontal){
      if(Math.abs(delta)<6)return;
      if(Math.abs(e.clientY-g.y)>Math.abs(delta)){gesture.current=null;return;}
      g.horizontal=true;
      x.stop();
    }
    const dt=e.timeStamp-g.time;
    if(dt>0)g.velocity=(e.clientX-g.last)/dt;
    g.last=e.clientX;g.time=e.timeStamp;
    x.set(delta>0&&!addable?delta*.18:delta);
  }
  function release(e){
    const g=gesture.current;
    if(!g||g.id!==e.pointerId)return;
    gesture.current=null;
    if(!g.horizontal)return;
    const distance=e.clientX-g.start;
    const flick=e.timeStamp-g.time<90 && Math.abs(distance)>32 && g.velocity*Math.sign(distance)>.6;
    if(e.type!=='pointerup'||(!flick&&Math.abs(distance)<g.width*.3))return reset();
    move(Math.sign(distance));
  }
  async function move(direction){
    if(locked.current||!active||gesture.current)return;
    if(direction>0&&!addable){reset();return;}
    locked.current=true;setBusy(true);setError('');setOptions(false);
    try {
      const exit=reduced?null:animate(x,direction*window.innerWidth*1.15,{duration:.27,ease:'easeOut'});
      await Promise.all([exit,direction>0?api.sendFriendRequest(token,active.id):null]);
      if(!mounted.current)return;
      setPeople(old=>old.slice(1));
      setIntro("Hi! I'd like to chat.");
    } catch(e){if(mounted.current){reset();setError(e.message);}}
    finally {locked.current=false;setBusy(false);}
  }
  async function chat(){
    if(locked.current||gesture.current||!active)return;
    locked.current=true;
    setBusy(true);setError('');
    try {
      if(request){
        await api.social(token,'/requests','POST',{to:active.id,intro:intro.trim()});
        if(mounted.current)onSent(active,intro.trim());
      } else {
        await api.getOrCreateDM(token,active.id);
        await refreshChannels();
        if(mounted.current)go('home');
      }
    } catch(e){setError(e.message);} finally {locked.current=false;setBusy(false);}
  }
  if(managing && discovery)return <Connections token={token} discovery={discovery}
    refresh={()=>{setManaging(false);restart();}} back={()=>setManaging(false)}/>;
  return <>
    <div className="nc-hero"><h1>Find your people</h1>
      {discovery && <button className="nc-manage" onClick={()=>setManaging(true)}>
        {discovery.connected.length?'Manage connections':'Connect accounts'}
      </button>}
    </div>
    {error && <p role="alert">{error}</p>}
    {!active ? <div className="nc-center">
      {!error && <p>{!people?'Finding people…':!discovery?.connected.length
        ?'Connect Facebook or Google Contacts to find people you know.'
        :'No more connected profiles to show.'}</p>}
      {people && <button onClick={restart}>Try again</button>}
      <button onClick={()=>go('home')}>Back to home</button>
    </div> : <>
      <div className="nc-stack" aria-busy={busy}>
        {people.slice(0,3).map((person,i)=><motion.article key={person.id}
          className="nc-card" aria-hidden={i!==0} tabIndex={i?-1:0}
          style={i?{zIndex:3-i,rotate:i===1?nextRotate:rearRotate,x:i===1?nextShift:rearShift,scale:i===1?nextScale:.93}:
            {zIndex:3,x,rotate:reduced?0:rotation}}
          onPointerDown={start} onPointerMove={drag} onPointerUp={release}
          onPointerCancel={release} onLostPointerCapture={release}
          onKeyDown={e=>{
            if(i||e.repeat||options||e.target!==e.currentTarget)return;
            if(e.key==='ArrowLeft')move(-1);
            if(e.key==='ArrowRight')move(1);
          }}>
          {person.avatar && <img draggable={false} src={person.avatar} alt="" onError={e=>{e.currentTarget.hidden=true;}}/>}
          <Avatar person={{displayName:nameOf(person)}} size={96}/>
          <div className="nc-card-info">
            <h2>{nameOf(person)}</h2>
            <p>{person.displayName && person.displayName!==person.username ? '@'+person.username : person.handle}</p>
            <div className="nc-traits">
              {person.mutual>0 && <span>{person.mutual} mutual friend{person.mutual===1?'':'s'}</span>}
              {person.interests?.slice(0,2).map(tag=><span key={tag}>{tag}</span>)}
            </div>
          </div>
          {!i && <>
            <motion.span className="nc-swipe-mark" style={{opacity:skipOpacity}}><RiArrowLeftLine/></motion.span>
            {addable && <motion.span className="nc-swipe-mark nc-add-mark" style={{opacity:addOpacity}}><RiUserAddLine/></motion.span>}
            <button className="nc-safety" aria-label="Profile safety" aria-expanded={options} disabled={busy} onClick={()=>setOptions(!options)}><RiShieldLine/></button>
            {options && <div className="nc-safety-options">
              {['Report','Block'].map(action=><button key={action} onClick={()=>{
                setOptions(false);
                const detail=action==='Block'?{block:person}:{reportUser:person.id};
                window.dispatchEvent(new CustomEvent('open-social',{detail:{tab:'Discover',...detail}}));
              }}>{action}</button>)}
            </div>}
            <button className="nc-sr-next" disabled={busy} onClick={()=>move(-1)}>Next profile</button>
          </>}
        </motion.article>)}
      </div>
      {request && <input disabled={busy} aria-label="Introduction" maxLength={400} placeholder="Introduce yourself" value={intro} onChange={e=>setIntro(e.target.value)}/>}
      <div className="nc-pair">
        <button disabled={!addable||busy} onClick={()=>move(1)}>{active.friend?'Friends':active.requested?'Pending':'Add Friend'}</button>
        <button className="nc-primary" disabled={busy||active.messaging==='off'||(request&&!intro.trim())} onClick={chat}>
          {active.messaging==='off'?'Chat unavailable':active.messaging==='open'?'Message':'Request chat'}
        </button>
      </div>
    </>}
  </>;
}
