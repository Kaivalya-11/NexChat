const {JSDOM,VirtualConsole}=require('jsdom');
const {html}=require('./client.generated.json');
const brand='data:image/png;base64,'+require('node:fs').readFileSync(require('node:path').join(__dirname,'../assets/new nexchat-icon.png'),'base64');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function test(token){
 const errors=[],events=[],requests=[];
 const friendTargets=[];
 const inbox=[];
 let linked=false,providerOpened=false;
 const user={id:'1',username:'Demo',role:token==='admin'?'admin':'user',isAdmin:token==='admin'};
 const vc=new VirtualConsole();
 vc.on('jsdomError',e=>errors.push(e.message.slice(0,120)));
 vc.on('error',e=>errors.push(String(e).slice(0,120)));
 const dom=new JSDOM(html,{virtualConsole:vc,url:'https://nexchat.invalid/',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
 w.ReactNativeWebView={postMessage:s=>{events.push(JSON.parse(s));if(JSON.parse(s).type==='ready')w.startNexChat(token)}};
 w.scrollTo=()=>{};w.innerWidth=Number(process.env.TEST_WIDTH||375); w.innerHeight=Number(process.env.TEST_HEIGHT||812);
 Object.defineProperty(w,'visualViewport',{value:Object.assign(new w.EventTarget(),{
   height:w.innerHeight,width:w.innerWidth,offsetTop:0,offsetLeft:0,scale:1
 })});
 w.matchMedia=query=>({matches:query.includes('prefers-reduced-motion')&&process.env.TEST_REDUCE==='1',addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
 w.IntersectionObserver=class {observe(){} unobserve(){} disconnect(){}};
 w.ResizeObserver=class {
   constructor(callback){this.callback=callback;}
   observe(element){
     if(element.matches('div.message-input-container'))element.simulateResize=this.callback;
   }
   unobserve(){}
   disconnect(){}
 };
 w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.HTMLElement.prototype.setPointerCapture=()=>{};
 w.HTMLElement.prototype.scrollTo=()=>{};
 w.WebSocket=class{close(){} addEventListener(){}};
 const channels=['empty','first'].includes(token)?[]:[{id:'2',name:'General',isGroup:true,members:['1'],lastMessage:{content:'Test preview',type:'text'}}];
 if(token==='filters'){
   user.avatar='https://example.com/demo.png';
   channels.push({id:'3',name:'DM: Demo & Mia',isGroup:false,members:['1','9']},
     {id:'4',name:'Art club',isGroup:true,members:['1']},
     {id:'5',name:'DM: Demo & Finn',isGroup:false,members:['1','8']});
   inbox.push({id:'6',incoming:true,user:{id:'7',username:'Kai'},intro:'Hello'});
 }
 w.fetch=async (url,options={})=>{requests.push(url);
 if(url.endsWith('/friends/requests') && options.method==='POST'){
   friendTargets.push(JSON.parse(options.body).to);
   if(friendTargets.length===1) return {ok:false,status:409,text:async()=>JSON.stringify({error:'Try again'})};
 }
 /** @type {object} */
 let data=[];
 if(url.endsWith('/social/requests') && options.method==='POST'){
   const {to,intro}=JSON.parse(options.body);
   inbox.push({id:'sent',incoming:false,user:{id:to,handle:'NX-2345'},intro});
   data={ok:true};
 }
 if(url.includes('/social?')) data={
   discovery:{mode:'connections',available:['facebook','google'],connected:['google']},
   me:{id:'1',username:'Demo',handle:'NX-1234'},people:Array.from({length:25},(_,i)=>({id:String(i+3),username:'Riley'+i,handle:'NX-'+(2345+i),mutual:2,interests:['art'],allowFriends:true,messaging:'request'})),
   preferences:{interests:[],city:'',showMutual:true,discoverable:true,allowFriends:true,allowRequests:true},
   requests:inbox,contacts:[],circles:[],shared:[],blocked:[],joined:[],rooms:[{id:'4',name:'Art club',visibility:'public',count:5}]
 };
 if(token==='old-server' && url.includes('/social?'))delete data.discovery;
 if(token==='connections'){
   w.open=url=>{providerOpened=url.startsWith('https://accounts.google.com/');};
   if(url.includes('/social?'))data.discovery.connected=linked?['google']:[];
   if(url.endsWith('/connections/google/start'))data={url:'https://accounts.google.com/o/oauth2/v2/auth'};
   if(url.endsWith('/connections/google/confirm')){
     linked=JSON.parse(options.body).code==='12345678';data={connected:linked};
   }
   if(url.endsWith('/connections/google') && options.method==='DELETE'){linked=false;data={connected:false};}
 }
 if(token==='filters' && url.includes('/social?')) Object.assign(data,{
   joined:[{id:'4',name:'Art club'}],circles:[{id:'10',members:['9']}],
   shared:[{id:'11',user:{id:'12',username:'Jo'},status:'Painting'}]
 });
 if(url.endsWith('/admin/overview')) data={stats:{recent:{users:[],channels:[],auditLogs:[]}},server:{}};
 if(url.endsWith('/admin/verify')) data={ok:true,user};
 if(url.endsWith('/auth/me')) data=user;
 if(url.endsWith('/auth/users')) data=[{id:'9',username:'Sam'}];
 if(url.endsWith('/friends')) data=[{id:'9',username:'Sam',canChat:true},{id:'10',username:'Alex',canChat:false}];
 if(url.includes('/messages/4?')) data=[
   {id:'m1',sender:{id:'9',username:'Sam'},content:'See you tomorrow?',type:'text',createdAt:new Date().toISOString()},
   {id:'m2',sender:user,content:'Hi',type:'text',createdAt:new Date().toISOString(),readBy:[{userId:'1'},{userId:'9'}]},
   {id:'m3',sender:user,content:'One line\nAnother line',type:'text',createdAt:new Date().toISOString()},
   {id:'m4',sender:user,content:'',media:[{fileType:'image',fileName:'photo.png',url:brand}],createdAt:new Date().toISOString()}
 ];
 if(url.endsWith('/auth/profile')) data={...user,...JSON.parse(options.body)};
 if(url.endsWith('/channels')||url.endsWith('/channels?previews=1')) {
   if(options.method==='POST'){
     const channel={name:JSON.parse(options.body).name,id:'3',isGroup:true,members:['1']};
     channels.push(channel); data=channel;
   } else data=channels;
 }
 if(url.endsWith('/channels/dm')){
   const channel={id:'4',name:'DM: Demo & Sam',isGroup:false,members:['1',JSON.parse(options.body).targetUserId]};
   channels.push(channel); data=channel;
 }
 return {ok:true,status:200,text:async()=>JSON.stringify(data),json:async()=>data}};
 }});
 await wait(600);
 const doc=dom.window.document;
 const assert=require('node:assert/strict');
 const button=name=>[...doc.querySelectorAll('button')].find(b=>[b.title,b.getAttribute('aria-label') || b.textContent].includes(name));
 async function click(name){
   const b=button(name);
   assert.ok(b, 'Missing '+name+' '+errors);
   b.click();
   await wait(100);
 }
 const code=doc.scripts[0].text;
 assert.ok(html.includes('sha256-'+require('node:crypto').createHash('sha256').update(code).digest('base64')));
 assert.ok(!/saved_chat_password|NativeChat|localhost:3001/.test(html));
 if(token==='old-server'){
   await click('Discover');
   assert.ok(!doc.querySelector('.nc-card'));
   assert.match(doc.querySelector('[role=alert]').textContent,/Update the NexChat server/);
   console.log('Old server recommendations blocked');
 } else if(token==='connections'){
   await click('Discover');
   assert.ok(!doc.querySelector('.nc-card'));
   await click('Connect accounts');
   assert.ok(button('Connect Facebook'));
   await click('Connect Google Contacts');
   assert.ok(providerOpened && button('Confirm connection').disabled);
   const field=doc.querySelector('.nc-connections input');
   Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(field,'12345678');
   field.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   await click('Confirm connection');
   assert.ok(doc.querySelector('.nc-card'));
   await click('Manage connections');
   await click('Disconnect Google Contacts');
   assert.ok(!doc.querySelector('.nc-card') && button('Connect accounts'));
   console.log('Discover connection gate, confirmation and unlink passed');
 } else if(token==='filters'){
   const menu=doc.querySelector('#nc-filter-options');
   assert.equal(doc.querySelector('.nc-explore i'),null);
   assert.ok(doc.querySelector('.nc-stories button:first-child + .nc-own-story .nc-story-photo > i svg'));
   assert.equal(doc.querySelector('.nc-own-story img').src,user.avatar);
   assert.ok(menu.hidden);
   assert.deepEqual([...doc.querySelectorAll('.nc-inbox-filters > button')].map(b=>b.textContent),
     ['All','Direct Messages','Channels','']);
   await click('More message filters');
   assert.ok(!menu.hidden);
   dom.window.mobileBack();
   await wait(100);
   assert.ok(menu.hidden);
   const names=()=>[...doc.querySelectorAll('.nc-inbox .nc-row b')].map(b=>b.textContent).sort();
   for(const [filter,expected] of Object.entries({
     'Direct Messages':['Finn','Mia'],Channels:['General'],Communities:['Art club'],
     Circles:['Jo','Mia'],Requests:['Kai'],All:['Art club','Finn','General','Jo','Kai','Mia']
   })){
     if(menu.contains(button('Filter by '+filter))) await click('More message filters');
     await click('Filter by '+filter);
     assert.ok(menu.hidden);
     assert.equal(button('Filter by '+filter).getAttribute('aria-pressed'),'true');
     assert.deepEqual(names(),expected);
   }
   console.log('Inbox category filters passed');
 } else if(token==='first'){
   const lights=[...doc.querySelectorAll('.nc-glow > div')];
   if(process.env.TEST_REDUCE==='1') assert.equal(lights.length,0);
   else {
     assert.equal(lights.length,2);
     lights.forEach(light=>assert.ok(light.querySelector('svg path')));
     const start=lights.map(light=>light.style.transform);
     await wait(350);
     lights.forEach((light,i)=>assert.notEqual(light.style.transform,start[i]));
     console.log('Both homepage glow layers moved');
   }
   assert.equal(doc.querySelector('.nc-header h1 span').textContent,'Nex');
   assert.equal(doc.querySelector('.nc-brand-bar h1').textContent,'NexChat');
   assert.equal(doc.querySelectorAll('.nc-brand-bar > button').length,2);
   assert.equal(doc.querySelector('.nc-brand-bar h1 img'),null);
   for(const selector of ['.nc-shell.nx-home .nc-center img']){
     assert.ok(doc.querySelector(selector)?.src===brand,'Unexpected logo in '+selector);
   }
   assert.ok(button('Discover').classList.contains('nc-discover'));
   assert.ok(doc.body.textContent.includes('Welcome Demo'));
   assert.ok(doc.querySelector('#chat-dock').hidden);
   await click('Toggle navigation sidebar');
   const vertical = doc.querySelector('#chat-dock');
   const icon = vertical.querySelector('button');
   Object.defineProperty(vertical,'offsetParent',{value:doc.querySelector('.nc-shell')});
   vertical.offsetParent.getBoundingClientRect=()=>({left:0,top:0,width:390,height:800});
   vertical.getBoundingClientRect=()=>({left:12,top:84,width:56,height:266});
   icon.setPointerCapture=()=>{};
   const pointer=(type,x,y)=>icon.dispatchEvent(new dom.window.MouseEvent(type,{
     bubbles:true,clientX:x,clientY:y,detail:1
   }));
   pointer('pointerdown',32,105);
   pointer('pointermove',370,790);
   pointer('pointerup',370,790);
   pointer('click',370,790);
   await wait(60);
   assert.equal(vertical.hidden,false);
   assert.equal(vertical.style.right,'12px');
   assert.match(vertical.style.translate,/ -100%$/);
   await click('Toggle navigation sidebar');
   await click('Toggle navigation sidebar');
   assert.equal(vertical.dataset.edge,'right');
   vertical.getBoundingClientRect=()=>({left:322,top:526,width:56,height:266});
   pointer('pointerdown',345,540);
   pointer('pointermove',15,0);
   pointer('pointerup',15,0);
   await wait(60);
   assert.equal(vertical.style.left,'12px');
   assert.match(vertical.style.translate,/ -?0%$/);
   pointer('pointerdown',32,30);
   pointer('pointermove',35,32);
   pointer('pointerup',35,32);
   pointer('click',35,32);
   await wait(60);
   assert.ok(doc.querySelector('.nx-settings'));
   dom.window.mobileBack();
   await wait(300);
   await click('Discover');
   await click('Request chat');
   assert.ok(doc.querySelector('.nc-inbox').textContent.includes('Request sent'));
   assert.equal(doc.querySelector('.nc-own-story .nc-avatar').textContent,'D');
   inbox.push({id:'received',incoming:true,user:{id:'88',username:'Maya'},intro:'Coffee?'});
   dom.window.dispatchEvent(new dom.window.Event('focus'));
   await wait(120);
   const rows=doc.querySelectorAll('.nc-inbox .nc-row');
   assert.equal(rows[0].querySelector('b').textContent,'Riley0');
   assert.equal(rows[1].querySelector('b').textContent,'Maya');
   assert.ok(rows[1].textContent.includes('Chat request'));
   rows[1].click();
   await wait(200);
   assert.ok(doc.querySelector('.nx-panel').textContent.includes('From Maya'));
   assert.ok([...doc.querySelectorAll('.nc-request')].some(card => card.textContent.includes('Coffee?') && card.querySelector('.nc-badge').textContent==='Received'));
   assert.ok(button('cancel') && [...doc.querySelectorAll('.nc-badge')].some(b=>b.textContent==='Sent'));
   assert.ok(button('accept') && button('decline'));
   assert.ok(!doc.querySelector('#chat-dock').hidden);
   console.log('First request to Chat Home passed');
 } else if(token==='empty'){
   const openSettingsMenu=async()=>{await click('Back to chats');await click('Open settings');await click('Conversation menu');};
   assert.ok(doc.body.textContent.includes('Welcome Demo'));
   assert.ok(doc.querySelector('#chat-dock').hidden);
   await click('Your Profile');
   assert.ok(doc.querySelector('.nc-form'));
   const name=doc.querySelector('.nc-form input[required]');
   Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(name,'Kiwwii');
   name.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   await click('Continue');
   assert.ok(requests.some(url=>url.endsWith('/auth/profile')));
   assert.ok(doc.body.textContent.includes('Welcome Kiwwii'));
   await click('Toggle navigation sidebar');
   await click('Open Messages');
   await click('Conversation menu');await click('Create channel');
   await click('Close create channel modal');
   await wait(350);
   await click('Create channel');
   const input=doc.querySelector('input[placeholder="e.g. engineering"]');
   assert.ok(input);
   Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(input,'engineering');
   input.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   await wait(80);
   input.form.querySelector('[type=submit]').click();
   await wait(500);
   assert.ok(!doc.querySelector('.nx-settings'));
   assert.ok(doc.querySelector('.nx-header')?.textContent.includes('engineering'));
   await openSettingsMenu();
   await click('Start direct message');
   await click('Close direct message modal');
   await wait(350);
   await click('Start direct message');
   const person=doc.querySelector('.modal-content .hover-item');
   assert.ok(person?.textContent.includes('Sam'));
   person.click();
   await wait(500);
   assert.ok(!doc.querySelector('.nx-settings'));
   assert.ok(doc.querySelector('.nx-header')?.textContent.includes('Sam'));
   assert.equal(doc.querySelector('.nc-day')?.textContent,'Today');
   assert.equal(doc.querySelectorAll('.nc-day').length,1);
   assert.ok(doc.querySelector('[data-own=false]')?.textContent.includes('See you tomorrow?'));
   assert.ok(doc.querySelector('[data-own=true] .nc-receipt svg'));
   assert.equal(doc.querySelectorAll('.nc-messages .message-bubble > .nc-receipt:last-child time[datetime]').length,4);
   assert.ok(doc.querySelector('[data-media=true] > .nc-receipt time').textContent.trim());
   assert.equal(doc.querySelector('.nc-action-dialog'),null);
   assert.ok(doc.querySelector('.nc-messages > .nc-scroll-end:last-child'));
   const frame=doc.querySelector('.nc-conversation-frame');
   const composer=frame.querySelector('div.message-input-container');
   const list=frame.querySelector('.nc-messages');
   Object.defineProperty(frame.querySelector('.nc-thread-top'),'offsetHeight',{value:76});
   Object.defineProperty(composer,'offsetHeight',{value:132,configurable:true});
   Object.defineProperty(list,'scrollHeight',{value:800,configurable:true});
   composer.simulateResize();
   assert.equal(frame.style.getPropertyValue('--chat-top'),'76px');
   assert.equal(frame.style.getPropertyValue('--chat-bottom'),'132px');
   assert.equal(list.scrollTop,800);
   list.scrollTop=160;
   list.dispatchEvent(new dom.window.Event('scroll'));
   Object.defineProperty(composer,'offsetHeight',{value:74});
   composer.simulateResize();
   assert.equal(list.scrollTop,160);
   assert.equal(frame.style.getPropertyValue('--chat-bottom'),'74px');
   delete list.scrollHeight;
   const bubble=doc.querySelector('[data-own=true]');
   const press=new dom.window.Event('touchstart',{bubbles:true});
   Object.defineProperty(press,'touches',{value:[{clientX:250,clientY:420}]});
   bubble.dispatchEvent(press);
   await wait(530);
   assert.equal(doc.querySelectorAll('body > .nc-action-dialog[open]').length,1);
   assert.equal(doc.querySelector('.nc-messages .nc-action-dialog'),null);
   assert.equal(doc.querySelectorAll('.nc-quick button').length,6);
   assert.ok(button('Delete message') && !button('Block sender'));
   await click('Reply to message');
   assert.equal(doc.querySelector('.nc-action-dialog'),null);
   await click('Cancel reply');
   const openActions=async()=>{
     doc.querySelector('[data-own=false]').dispatchEvent(new dom.window.MouseEvent('contextmenu',{bubbles:true}));
     await wait(100);
   };
   await openActions();
   assert.ok(button('Report message') && button('Block sender') && !button('Delete message'));
   assert.ok(doc.querySelector('.nc-action-dialog header').textContent.includes('See you tomorrow?'));
   await click('Add reaction');
   assert.ok(button('Back to reactions'));
   dom.window.mobileBack();
   await wait(100);
   await click('React with heart');
   assert.equal(doc.querySelector('.nc-action-dialog'),null);
   await openActions();
   dom.window.mobileBack();
   await wait(100);
   assert.equal(doc.querySelector('.nc-action-dialog'),null);
   console.log('Message actions, permissions, quick reactions and picker navigation passed');
   const draft=doc.querySelector('.nc-thread textarea');
   draft.focus();
   const viewport=dom.window.visualViewport;
   const app=doc.querySelector('.app-container');
   viewport.height=420;
   viewport.dispatchEvent(new dom.window.Event('resize'));
   assert.equal(app.style.getPropertyValue('--chat-viewport-height'),'420px');
   viewport.offsetTop=18;
   viewport.dispatchEvent(new dom.window.Event('scroll'));
   assert.equal(app.style.getPropertyValue('--chat-viewport-top'),'18px');
   assert.equal(doc.activeElement,draft);
   viewport.height=dom.window.innerHeight;
   viewport.offsetTop=0;
   viewport.dispatchEvent(new dom.window.Event('resize'));
   assert.equal(app.style.getPropertyValue('--chat-viewport-height'),dom.window.innerHeight+'px');
   const send=button('Send message');
   assert.ok(send.disabled);
   const typeDraft=value=>{
     Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype,'value').set.call(draft,value);
     draft.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   };
   typeDraft('   ');
   assert.ok(send.disabled);
   typeDraft('Testing the composer');
   assert.ok(!send.disabled);
   await click('Send message');
   assert.equal(draft.value,'');
   assert.ok(send.disabled);
   assert.ok(doc.querySelector('.nc-messages').textContent.includes('Testing the composer'));
   assert.equal(doc.querySelector('.nc-thread textarea').placeholder,'Message Sam…');
   await click('Conversation options');
   assert.ok(button('Voice call') && button('Video call'));
   console.log('Channel creation and starting a chat passed');
 } else if (token==='admin') {
   assert.equal(doc.querySelector('a[href="/admin"]'),null);
   assert.ok(!requests.some(url=>url.includes('/admin/')));
   assert.equal(doc.querySelector('.sidebar-container'),null);
   console.log('Previous admin account sees regular preview UI');
 } else if (!token) {
   assert.ok([...doc.images].some(img=>img.src===brand),'Missing sign-in logo');
   await click('Forgot password?');
   const fill = (selector, value) => {
     const field = doc.querySelector(selector);
     Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(field,value);
     field.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   };
   fill('input[autocomplete=username]', 'Demo');
   await click('Send reset code');
   assert.ok(requests.some(url=>url.endsWith('/auth/forgot-password')));
   fill('input[autocomplete=one-time-code]', '01234567');
   fill('input[placeholder="At least 12 characters"]', 'example passphrase');
   fill('label:last-of-type input', 'different passphrase');
   await click('Reset password');
   assert.ok(doc.querySelector('[role=alert]'));
   fill('label:last-of-type input', 'example passphrase');
   await click('Reset password');
   assert.ok(requests.some(url=>url.endsWith('/auth/reset-password')));
   assert.match(doc.body.textContent,/Password updated/);
   await click('Back to sign in');
   await click("Don't have an account? Sign up");
   assert.ok(doc.querySelector('input[type=email]'));
   console.log('Registration form passed');
 } else {
   assert.equal(doc.querySelector('.nx-shortcuts'),null);
   async function checkLinks(selector,labels){
     const links=[...doc.querySelectorAll(selector)];
     assert.deepEqual(links.map(b=>b.textContent.trim()),labels);
     for(const link of links){
       link.click();
       await wait(150);
       assert.equal(doc.querySelector('.nx-panel header h2').textContent.trim(),link.textContent.trim());
       assert.equal(doc.querySelector('.nx-panel nav'),null);
       if(link.textContent.trim()==='My ID'){
         const svg=doc.querySelector('.nx-identity svg');
         assert.ok(svg);
         const sharp=require(require.resolve('../../client/node_modules/sharp'));
         const jsQR=require(require.resolve('../../client/node_modules/jsqr'));
         const pixels=await sharp(Buffer.from(svg.outerHTML)).resize(400,400).ensureAlpha().raw().toBuffer();
         assert.equal(jsQR(new Uint8ClampedArray(pixels),400,400).data,'nexchat:NX-1234');
       }
       if(link.textContent.trim()==='Privacy') assert.equal(doc.querySelectorAll('.nx-panel input[type=checkbox]').length,4);
       await click('Close '+link.textContent.trim());
       await wait(250);
     }
   }
   assert.equal(doc.querySelectorAll('.sidebar-pill button').length,5);
   const menu='Toggle navigation sidebar';
   let dock=doc.querySelector('#chat-dock');
   assert.ok(!dock.hidden);
   assert.ok(dock.classList.contains('nc-bottom'));
   assert.deepEqual([...dock.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')),
     ['Open Messages','Open Friends','Open Communities','Open Circles','Open Requests']);
   assert.equal(button('Open Messages').getAttribute('aria-current'),'page');
   for (const label of ['Communities','Circles','Requests']) {
     await click('Open '+label);
     assert.ok(!dock.hidden);
     assert.equal(doc.querySelector('.nx-panel header h2').textContent.trim(),label);
     assert.equal(doc.querySelector('.nx-panel nav'),null);
     assert.ok(doc.querySelector('.nx-panel.nc-social'));
     const socialDock = doc.querySelector('dialog #social-dock.nc-bottom');
     assert.equal(socialDock.querySelectorAll('button').length,5);
     assert.equal(socialDock.querySelector('[aria-current="page"]').getAttribute('aria-label'),'Open '+label);
     if(label==='Communities') {
       assert.ok(doc.querySelector('.nx-panel').textContent.includes('Art club'));
       assert.ok(doc.querySelector('.nc-joined') && button('Scan or share QR') && button('Create Community'));
     }
     if(label==='Circles'){
       assert.ok(doc.querySelector('.nc-circles').textContent.includes('No circle updates yet.'));
       await click('Create Circle');
       assert.ok(doc.querySelector('.nx-panel form'));
     }
     await click('Close '+label);
     await wait(300);
   }
   await click('Open Communities');
   doc.querySelector('#social-dock [aria-label="Open Requests"]').click();
   await wait(100);
   assert.equal(doc.querySelector('.nc-social h2').textContent.trim(),'Requests');
   doc.querySelector('#social-dock [aria-label="Open Messages"]').click();
   await wait(300);
   assert.equal(doc.querySelector('#social-dock'),null);
   await click('Open settings');await click('Appearance');
   await click('Switch to Light Mode');
   assert.equal(doc.documentElement.dataset.theme,'light');
   await click('Switch to Dark Mode');await click('Back from settings');
   assert.equal(doc.documentElement.dataset.theme,'dark');
   assert.ok(doc.querySelector('.nc-inbox').textContent.includes('General'));
   assert.ok(doc.querySelector('.nc-inbox').textContent.includes('Test preview'));
   await click('Search conversations');
   assert.ok(doc.querySelector('[aria-label="Find conversations"]'));
   await click('Search conversations');
   await click('Open Friends');
   assert.ok(doc.querySelector('.nc-friends'));
   assert.equal(doc.querySelectorAll('.nc-row').length,2);
   assert.ok(doc.querySelectorAll('.nc-row')[1].textContent.includes('Chat unavailable'));
   assert.equal(doc.querySelectorAll('.nc-row')[1].querySelectorAll('button').length,1);
   assert.equal(doc.querySelector('.nc-friends img'),null);
   await click('Requests');
   await click('Add Friends');
   await click('Discover');
   assert.equal(doc.querySelectorAll('.nc-card').length,3);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley0'));
   assert.equal(doc.querySelector('.nc-hint'),null);
   const swipe=async(dx,cancel=false)=>{
     const card=doc.querySelector('.nc-card');
     const fire=(type,offset)=>card.dispatchEvent(new dom.window.PointerEvent(type,{
       pointerId:1,pointerType:'touch',clientX:180+offset,clientY:200,bubbles:true,button:0
     }));
     fire('pointerdown',0);
     await wait(20);
     fire('pointermove',dx);
     fire(cancel?'pointercancel':'pointerup',dx);
     await wait(420);
   };
   await swipe(12);
   await swipe(140,true);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley0'));
   assert.equal(friendTargets.length,0);
   await swipe(-145);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley1'));
   await swipe(145);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley1'));
   assert.ok(doc.querySelector('[role=alert]'));
   await swipe(145);
   assert.deepEqual(friendTargets,['4','4']);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley2'));
   await click('Add Friend');
   await wait(350);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley3'));
   assert.deepEqual(friendTargets,['4','4','5']);
   await swipe(-55);
   assert.ok(doc.querySelector('.nc-card').textContent.includes('Riley4'));
   await click('Profile safety');
   assert.ok(button('Report') && button('Block'));
   await click('Profile safety');
   console.log('Discover swipe, cancellation, request retry and safety controls passed');
   await click('Request chat');
   assert.ok(requests.some(url=>url.endsWith('/social/requests')));
   assert.ok(doc.querySelector('.nc-inbox').textContent.includes('Request sent'));
   await click('Open settings');
   assert.equal(doc.querySelector('.sidebar-container'),null);
   assert.equal(doc.querySelector('.nc-identity b').textContent,'Demo');
   assert.equal(doc.querySelector('.nc-nex-id').textContent,'NX-1234');
   assert.deepEqual([...doc.querySelectorAll('.nc-settings-list button')].map(b=>b.getAttribute('aria-label')),
     ['Appearance','Chat & Messaging','Notifications & Sound','Privacy & Security','Account & System']);
   await click('Conversation menu');
   assert.ok(button('Create channel') && button('Start direct message'));
   await click('Conversation menu');
   await click('Back from settings');
   [...doc.querySelectorAll('.nc-row')].find(row=>row.textContent.includes('General')).click();
   await wait(200);
   assert.ok(!doc.querySelector('#chat-dock'));
   await click('Conversation options');
   assert.ok(button('View channel members'));
   dom.window.mobileBack();
   await wait(80);
   assert.ok(!doc.querySelector('.nc-conversation-actions'));
   await click('Back to chats');
   await click('Open settings');
   await click('Account & System');
   await checkLinks('.nx-settings .nx-account-links button:first-child',['My ID']);
   await click('Back to settings');
   await click('Privacy & Security');
   await checkLinks('.nx-settings .nc-setting-action',['Privacy']);
   await click('Back to settings');
   await click('Appearance');
   assert.equal(doc.querySelector('.modal-overlay .nx-settings'),null);
   const choices=doc.querySelectorAll('.nx-settings .nx-setting-choice');
   assert.equal(choices.length,2);
   for (const row of choices) {
     const option=row.querySelector('button[aria-pressed="false"]');
     option.click();
     await wait(80);
     assert.equal(option.getAttribute('aria-pressed'),'true');
   }
   await click('Back from settings');
   assert.equal(doc.querySelector('.nx-settings'),null);
   await click('Open settings');await click('Chat & Messaging');
   dom.window.mobileBack();
   await wait(450);
   dom.window.mobileBack();
   await wait(80);
   [...doc.querySelectorAll('.nc-row')].find(row=>row.textContent.includes('General')).click();
   await wait(200);
   await click('Conversation options');
   await click('Notifications');
   await click('Close notifications drawer');
   await click('Conversation options');
   assert.ok(doc.querySelector('.nx-header .nx-actions'));
   await click('Search');
   assert.ok(doc.querySelector('[placeholder="Search all messages..."]'));
   await click('Close search modal');
   await click('Attach file');
   assert.ok(button('Emoji') && button('Voice message'));
   assert.ok(doc.body.textContent.includes('Poll'));
   await click('Poll');
   assert.ok(doc.querySelector('[aria-label="Poll question"]'));
   await click('Close poll modal');
   await click('Back to chats');
   await click('Open Friends');
   assert.equal(button('Open Friends').getAttribute('aria-current'),'page');
   assert.ok(doc.querySelector('.nc-friends'));
   await click('Chat');
   await wait(250);
   assert.ok(doc.querySelector('.nc-contact')?.textContent.includes('Sam'));
   await click('Back to chats');
   await wait(150);
   assert.ok(doc.querySelector('.sidebar-pill'));
   assert.equal(doc.querySelector('a[href="/admin"]'),null);
   await click('Open settings');await click('Account & System');await click('Logout');
   assert.ok(events.some(e=>e.type==='session'&&e.value===null));
   console.log('Themes, navigation, Friends, settings, notifications, search and poll form passed');
 }
 assert.deepEqual(errors,[]);
 dom.window.close();
}
(async()=>{await test('old-server');await test('connections');await test('filters');await test('first');await test('empty');await test(null);await test('dummy');await test('admin')})().catch(e=>{console.error(e);process.exit(1)});
