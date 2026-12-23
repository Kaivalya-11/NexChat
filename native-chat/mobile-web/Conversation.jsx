import React, {useEffect, useRef, useState} from 'react';
import {RiArrowLeftLine, RiMoreLine} from 'react-icons/ri';
import {Avatar} from './Dock';
import {useChat} from '../../client/src/context/ChatContext';

export function conversationName(channel, username) {
  if (!channel) return '';
  if (channel.isGroup) return channel.name;
  return channel.peer?.displayName || channel.peer?.username ||
    channel.name.replace(/^DM: /,'').split(' & ').find(name=>name!==username) || channel.name;
}

export function ConversationFrame({children}) {
  const frame=useRef(null);
  React.useLayoutEffect(()=>{
    const viewport=window.visualViewport;
    const app=frame.current.closest('.app-container');
    if(!viewport || !app)return;
    function fitKeyboard(){
      if(viewport.scale!==1 || !viewport.height)return;
      app.style.setProperty('--chat-viewport-height',viewport.height+'px');
      app.style.setProperty('--chat-viewport-top',viewport.offsetTop+'px');
    }
    fitKeyboard();
    viewport.addEventListener('resize',fitKeyboard);
    viewport.addEventListener('scroll',fitKeyboard);
    return ()=>{
      viewport.removeEventListener('resize',fitKeyboard);
      viewport.removeEventListener('scroll',fitKeyboard);
      app.style.removeProperty('--chat-viewport-height');
      app.style.removeProperty('--chat-viewport-top');
    };
  },[]);
  const {activeChannelId,channels}=useChat();
  const ready=channels.some(channel=>channel.id===activeChannelId);
  React.useLayoutEffect(()=>{
    const root=frame.current;
    const header=root.querySelector('.nc-thread-top');
    const composer=root.querySelector('div.message-input-container');
    const list=root.querySelector('.nc-messages');
    if(!header || !composer || !list)return;
    // Only follow the bottom when the reader was already at the latest message.
    let atEnd=true;
    function track(){
      atEnd=list.scrollHeight-list.scrollTop-list.clientHeight<8;
    }
    function measure(){
      root.style.setProperty('--chat-top',header.offsetHeight+'px');
      root.style.setProperty('--chat-bottom',composer.offsetHeight+'px');
      if(atEnd)list.scrollTop=list.scrollHeight;
    }
    track();
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(composer);
    observer.observe(root);
    list.addEventListener('scroll',track,{passive:true});
    return ()=>{
      observer.disconnect();
      list.removeEventListener('scroll',track);
    };
  },[activeChannelId,ready]);
  return <div className="nc-conversation-frame" ref={frame}>{children}</div>;
}

export function DayDivider({date, previous}) {
  const day = new Date(date);
  if (previous && day.toDateString()===new Date(previous).toDateString()) return null;
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate()-1);
  const label = day.toDateString()===today.toDateString() ? 'Today' :
    day.toDateString()===yesterday.toDateString() ? 'Yesterday' :
    day.toLocaleDateString(undefined,{month:'short',day:'numeric',year:day.getFullYear()===today.getFullYear()?undefined:'numeric'});
  return <div className="nc-day">{label}</div>;
}

export function ConversationHeader({channel,user,onlineUsers,back,children}) {
  const [expanded,setExpanded]=useState(false);
  const trigger=useRef(null);
  const name=conversationName(channel,user.username);
  const peer=channel.members.find(id=>id!==user.id);
  const status=onlineUsers.get(peer)?.status || 'offline';
  const presence={online:'Online',away:'Away',dnd:'Do not disturb',offline:'Offline'};
  const online=channel.members.filter(id=>{
    const info=onlineUsers.get(id);
    return info && info.status!=='offline';
  }).length;
  useEffect(()=>{
    if(!expanded)return;
    function dismiss(event) {
      if(event.type==='keydown' && event.key!=='Escape')return;
      event.stopImmediatePropagation();
      setExpanded(false);
      trigger.current?.focus();
    }
    window.addEventListener('mobile-back',dismiss,true);
    window.addEventListener('keydown',dismiss,true);
    return ()=>{
      window.removeEventListener('mobile-back',dismiss,true);
      window.removeEventListener('keydown',dismiss,true);
    };
  },[expanded]);
  return <header className="nx-header nc-conversation">
    <button type="button" aria-label="Back to chats" onClick={back}><RiArrowLeftLine size={20}/></button>
    <Avatar size={38} person={{displayName:name,avatar:channel.peer?.avatar || channel.avatar}}
      presence={channel.isGroup?null:status}/>
    <div className="nc-contact">
      <h2>{name}</h2>
      <small data-presence={channel.isGroup?'online':status}>
        {channel.isGroup ? channel.members.length+' members · '+online+' online' : presence[status] || 'Offline'}
      </small>
    </div>
    <button type="button" ref={trigger} aria-label="Conversation options" aria-expanded={expanded}
      onClick={()=>setExpanded(!expanded)}><RiMoreLine size={20}/></button>
    {expanded && <>
      <div className="nc-options-shade" onClick={()=>setExpanded(false)}/>
      <div className="nx-actions nc-conversation-actions" onClick={e=>{
        if(e.target instanceof Element && e.target.closest('button'))setExpanded(false);
      }}>{children}</div>
    </>}
  </header>;
}
