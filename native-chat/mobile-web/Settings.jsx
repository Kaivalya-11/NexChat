import React,{useEffect,useState} from 'react';
import {RiMenuLine,RiCloseLine,RiArrowLeftLine,RiArrowRightSLine} from 'react-icons/ri';
import {useAuth} from '../../client/src/context/AuthContext';
import {useChat} from '../../client/src/context/ChatContext';
import {social} from '../../client/src/services/api';
import {openSocial} from '../../client/src/components/Social/SocialHub';
import CreateChannelModal from '../../client/src/components/Sidebar/CreateChannelModal';
import StartDMModal from '../../client/src/components/Sidebar/StartDMModal';
import ChannelSettingsModal from '../../client/src/components/Sidebar/ChannelSettingsModal';
import {Avatar} from './Dock';

const descriptions={
  appearance:'Theme, text size and time format',
  messaging:'Message previews and chat preferences',
  notifications:'Alerts, sounds and call preferences',
  privacy:'Visibility and privacy controls',
  account:'Profile, Nex ID and sign out'
};

export default function Settings({tabs,activeTab,select,theme,toggleTheme,profile,close,search,children}){
  const {user,token,logout}=useAuth();
  const {channels}=useChat();
  const [handle,setHandle]=useState(user.handle);
  const [menu,setMenu]=useState(false);
  const [dialog,setDialog]=useState(null);
  const current=tabs.find(tab=>tab.id===activeTab);
  useEffect(()=>{
    if(user.handle)return;
    let live=true;
    social(token,'?q=').then(data=>{if(live)setHandle(data.me?.handle);}).catch(()=>{});
    return ()=>{live=false;};
  },[token,user.handle]);
  useEffect(()=>{
    function back(event){
      if(event.type==='keydown' && event.key!=='Escape')return;
      if(document.querySelector('dialog[open]'))return;
      event.stopImmediatePropagation();
      if(dialog)setDialog(null);
      else if(menu)setMenu(false);
      else if(activeTab)select('');
      else close();
    }
    window.addEventListener('mobile-back',back,true);
    window.addEventListener('keydown',back,true);
    return ()=>{
      window.removeEventListener('mobile-back',back,true);
      window.removeEventListener('keydown',back,true);
    };
  },[dialog,menu,activeTab,select,close]);
  const dismiss=()=>setDialog(null);
  const nextTheme=theme==='dark'?'Light':'Dark';
  return <section className="nx-settings" aria-label="Application Settings">
    <header>
      {current ? <button aria-label="Back to settings" onClick={()=>select('')}><RiArrowLeftLine/></button> :
        <button aria-label="Conversation menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}><RiMenuLine/></button>}
      <h1>{current?.label || 'Settings'}</h1>
      <button aria-label="Back from settings" onClick={close}><RiCloseLine/></button>
    </header>
    {!current ? <main className="nc-settings-home">
      <button className="nc-identity" onClick={profile} aria-label="Edit my profile">
        <Avatar person={{username:user.username,avatar:user.avatar}} size={116}/>
        <b>{user.username}</b>
      </button>
      <button className="nc-nex-id" onClick={()=>openSocial('My ID')}>{handle || 'My Nex ID'}</button>
      <div className="nc-settings-list">
        {tabs.filter(tab=>descriptions[tab.id]).map(({id,label,icon})=>
          <button key={id} aria-label={label} onClick={()=>select(id)}>
            <span>{icon}</span><div>{label}<small>{descriptions[id]}</small></div><RiArrowRightSLine/>
          </button>)}
      </div>
      {menu && <div className="nc-settings-overlay" onClick={e=>{if(e.target===e.currentTarget)setMenu(false);}}>
        <div className="nc-settings-menu">
          <button onClick={()=>setDialog('dm')}>Start direct message</button>
          <button onClick={()=>setDialog('create')}>Create channel</button>
          <button onClick={()=>{close();search();}}>Search all messages</button>
          {channels.filter(c=>c.isGroup).map(c=><button key={c.id} onClick={()=>setDialog(c)}>Manage {c.name}</button>)}
        </div>
      </div>}
      {dialog==='create' && <CreateChannelModal onClose={dismiss} onSelectChannel={close}/>}
      {dialog==='dm' && <StartDMModal onClose={dismiss} onSelectChannel={close}/>}
      {dialog?.id && <ChannelSettingsModal channel={dialog} onClose={dismiss}/>}
    </main> : <>
      {activeTab==='appearance' && <button className="nc-setting-action" onClick={toggleTheme}>Switch to {nextTheme} Mode</button>}
      {activeTab==='privacy' && <button className="nc-setting-action" onClick={()=>openSocial('Privacy')}>Privacy</button>}
      {activeTab==='account' && <div className="nx-account-links">
        <button className="nx-launch" onClick={()=>openSocial('My ID')}>My ID</button>
        <button className="nx-launch" onClick={()=>{close();logout();}}>Logout</button>
      </div>}
      {children}
    </>}
  </section>;
}
