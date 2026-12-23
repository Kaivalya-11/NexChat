import React, {useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import EmojiPicker, {Theme} from 'emoji-picker-react';
import {RiAddLine, RiArrowLeftLine, RiCloseLine} from 'react-icons/ri';

const quick = [
  ['👍','thumbs up'], ['❤️','heart'], ['😂','laugh'], ['😮','surprise'], ['🔥','fire']
];

export default function MessageActions({message, user, onReact, close, children}) {
  const dialog=useRef(null);
  const more=useRef(null);
  const back=useRef(null);
  const [picking,setPicking]=useState(false);
  const mine=message.sender.id===user.id;
  const preview=message.type && message.type!=='text' ? message.type :
    message.content || message.media?.[0]?.fileName || 'Attachment';
  useLayoutEffect(()=>{
    const element=dialog.current;
    const previous=document.activeElement;
    if(element.showModal) element.showModal();
    else element.setAttribute('open','');
    element.focus({preventScroll:true});
    return ()=>{
      element.close?.();
      if(previous instanceof HTMLElement && previous.isConnected && !previous.matches('textarea,input'))
        previous.focus({preventScroll:true});
    };
  },[]);
  useLayoutEffect(()=>{
    function dismiss(event){
      if(event.type==='keydown' && event.key!=='Escape')return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if(picking)setPicking(false);
      else close();
    }
    window.addEventListener('mobile-back',dismiss,true);
    window.addEventListener('keydown',dismiss,true);
    return ()=>{
      window.removeEventListener('mobile-back',dismiss,true);
      window.removeEventListener('keydown',dismiss,true);
    };
  },[picking,close]);
  useLayoutEffect(()=>{
    if(picking) back.current?.focus({preventScroll:true});
    else more.current?.focus({preventScroll:true});
  },[picking]);

  return createPortal(
    <dialog ref={dialog} className="nc-action-dialog" aria-label="Message actions" tabIndex={-1}
      onTouchStart={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}
      onClick={e=>{e.stopPropagation();if(e.target===e.currentTarget)close();}}
      onCancel={e=>{e.preventDefault();close();}}>
      <section className="nc-action-sheet">
        <header>
          {picking && <button ref={back} aria-label="Back to reactions" onClick={()=>setPicking(false)}><RiArrowLeftLine/></button>}
          <div>
            <strong>{picking?'Choose a reaction':mine?'You':message.sender.displayName || message.sender.username}</strong>
            <p>{preview}</p>
          </div>
          <button aria-label="Close message actions" onClick={close}><RiCloseLine/></button>
        </header>
        {picking ? <EmojiPicker width="100%" height="min(55dvh,390px)" autoFocusSearch={false}
          theme={document.documentElement.dataset.theme==='light'?Theme.LIGHT:Theme.DARK}
          previewConfig={{showPreview:false}} onEmojiClick={choice=>onReact(choice.emoji)}/> :
        <>
          <div className="nc-quick" role="group" aria-label="Quick reactions">
            {quick.map(([emoji,label])=><button key={emoji} aria-label={'React with '+label}
              aria-pressed={!!message.reactions?.[emoji]?.includes(user.id)}
              onClick={()=>onReact(emoji)}>{emoji}</button>)}
            <button ref={more} aria-label="Add reaction" onClick={()=>setPicking(true)}><RiAddLine/></button>
          </div>
          <div className="nc-action-grid">{children}</div>
        </>}
      </section>
    </dialog>,document.body);
}
