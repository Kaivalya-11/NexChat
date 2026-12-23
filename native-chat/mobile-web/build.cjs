// Pack the sibling web client locally. EAS only needs the generated module.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const { extra } = require('../app.json').expo;
const client = path.resolve(__dirname, '../../client/src');
function replace(source, before, after) {
  if (!source.includes(before)) throw new Error('Web client changed. Review mobile integration for ' + before);
  return source.replace(before, after);
}
function removeMenuButton(source, label) {
  const index = source.indexOf('aria-label="' + label + '"');
  const start = source.lastIndexOf('<button', index);
  const end = source.indexOf('</button>', index);
  if (index < 0 || start < 0 || end < 0) throw Error('Missing menu button: ' + label);
  return source.slice(0, start) + source.slice(end + 9);
}
const mobile = {
  name: 'nexchat-mobile',
  setup(build) {
    build.onResolve({filter: /^mobile-social-pages$/}, () => ({path: path.join(__dirname,'SocialPages.jsx')}));
    build.onResolve({filter: /^mobile-message-actions$/}, () => ({path: path.join(__dirname,'MessageActions.jsx')}));
    build.onResolve({filter: /^mobile-conversation$/}, () => ({path: path.join(__dirname,'Conversation.jsx')}));
    build.onResolve({filter: /^mobile-logo$/}, () => ({path: path.join(__dirname, '../assets/new nexchat-icon.png')}));
    build.onLoad({filter: /new nexchat-icon\.png$/}, ({path: file}) => ({contents:fs.readFileSync(file), loader:'dataurl'}));
    const embedLogo = source => "import logo from 'mobile-logo';\n" +
      replace(source, 'src="/nexchat-indigo.png"', 'src={logo}');
    build.onResolve({filter: /^mobile-settings$/}, () => ({path: path.join(__dirname, 'Settings.jsx')}));
    build.onResolve({filter: /^mobile-dock$/}, () => ({path: path.join(__dirname, 'Dock.jsx')}));
    build.onResolve({ filter: /^next\/(link|navigation)$/ }, () => ({ path: path.join(__dirname, 'navigation.jsx') }));
    build.onLoad({filter: /[\\/]services[\\/]api\.js$/}, ({path: file}) => ({
      contents: replace(fs.readFileSync(file, 'utf8'), '/channels`, {', '/channels?previews=1`, {')
    }));
    build.onLoad({ filter: /[\\/](ChannelSettingsModal|ChatContext|AuthContext|AuthModal|App|CreateChannelModal|StartDMModal|SocialHub|AppSettingsModal|MessageList|MessageInput|MessageItem|ChatHeader|MediaPreviewModal|VideoCallModal)\.jsx$/ }, ({ path: file }) => {
      let s = fs.readFileSync(file, 'utf8');
      // Hide platform badges even if an older API returns a role. Group permissions stay intact.
      s = s.replace(/\{(?:user\.isAdmin|otherMember\.isAdmin|\(user\?\.isAdmin \|\| user\?\.role === 'admin'\)) && \(\s*<span[\s\S]*?<\/span>\s*\)\}/g, '');
      switch (path.basename(file)) {
        case 'ChatContext.jsx':
          s = replace(s, 'const [channels,', 'const [channelsReady, setChannelsReady] = useState(false);\n  const [channels,');
          s = replace(s, 'setChannels(data);', 'setChannels(data); setChannelsReady(true);');
          s = replace(s, "console.error('Failed to load channels:", "setChannelsReady(true); console.error('Failed to load channels:");
          s = replace(s, 'refreshChannels: loadChannels,', 'channelsReady, refreshChannels: loadChannels,');
          s = replace(s, 'newChannels.unshift(c);', 'newChannels.unshift({...c, lastMessage: msg});');
          s = replace(s, 'setActiveChannelId(data[0].id);',
            "setActiveChannelId(current => current === 'friends' || data.some(c => c.id === current) ? current : null);");
          break;
        case 'AuthContext.jsx':
          // Session data lives in native SecureStore, never persistent browser storage.
          s = replace(s, "localStorage.getItem('chat_token')", "window.mobileSession.read()");
          s = s.replaceAll("localStorage.setItem('chat_token', data.token)", "window.mobileSession.write(data.token)");
          s = replace(s, "localStorage.removeItem('chat_token')", "window.mobileSession.write(null)");
          if (s.includes('chat_token')) throw Error('Review new session persistence code');
          break;
        case 'AuthModal.jsx':
          s = s.replace("backgroundColor: '#0B1013'", "backgroundColor: '#0B0D10'")
            .replace('          #0B1013', '          #0B0D10');
          s = embedLogo(s);
          s = s.replaceAll("localStorage.getItem('saved_chat_password')", "''")
            .replaceAll("localStorage.setItem('saved_chat_password', password);", '')
            .replaceAll("localStorage.removeItem('saved_chat_password');", '')
            .replace('Remember me', 'Remember username')
            .replace('Keep me logged in for 30 days', 'Fill in my username on this device')
            .replace('END-TO-END SECURE', 'NEXCHAT')
            .replace('await login(username, password)', 'await login(username.trim(), password)')
            .replace('await register({ username, password, email })', 'await register({ username: username.trim(), password, email: email.trim() })');
          if (s.includes('saved_chat_password')) throw Error('Unexpected password storage');
          break;
        case 'SocialHub.jsx': {
          // Direct username/QR lookups remain explicit. Never use directory rows
          // as fallback suggestions in the secondary social dialog.
          s = replace(s, "const next = await api.social(token, '?q=' + encodeURIComponent(query));",
            `const recommending = tab === 'Discover' && !query.trim().replace(/^@/, '');
             const next = await api.social(token, recommending ? '?recommend=connections' : '?q=' + encodeURIComponent(query));
             if (recommending && next.discovery?.mode !== 'connections') next.people = [];`);
          s = replace(s, '}, [token, query]);', '}, [token, query, tab]);');
          s = replace(s, 'const people = data.people.filter(',
            "const people = (tab === 'Discover' && !query.trim().replace(/^@/, '') && data.discovery?.mode !== 'connections' ? [] : data.people).filter(");
          s = replace(s, 'if (detail.block)', "if (detail.reportUser) report('user',detail.reportUser); if (detail.block)");
          s = replace(s, "await post('block/' + person.id, { block: true }, 'PUT');",
            "await post('block/' + person.id, { block: true }, 'PUT'); window.dispatchEvent(new CustomEvent('profile-blocked',{detail:person.id}));");
          // Mobile opens each section directly from the drawer, dock or Settings.
          const start = s.indexOf('<nav aria-label="Social sections">');
          const end = s.indexOf('</nav>', start);
          if (start < 0 || end < 0) throw Error('Review mobile social navigation');
          s = s.slice(0, start) + s.slice(end + '</nav>'.length);
          s = replace(s, 'aria-label="Close Discover"', "aria-label={'Close ' + tab}");
          s = "import { EmptyState, CreateLabel, RequestInfo } from 'mobile-social-pages';\n" + s;
          s = replace(s, 'SocialHub({ closeSidebar })', 'SocialHub({ closeSidebar, renderDock })');
          s = replace(s, 'className="nx-panel"', 'className={["Communities","Circles","Requests"].includes(tab) ? "nx-panel nc-social" : "nx-panel"}');
          s = replace(s, '</dialog>', '{["Communities","Circles","Requests"].includes(tab) && renderDock(tab, go)}</dialog>');
          s = replace(s, 'aria-label="Search Discover"', "aria-label={'Search ' + tab}");
          s = replace(s, '+ Create community', '<CreateLabel item="Community"/>');
          s = replace(s, '+ New circle', '<CreateLabel item="Circle"/>');
          s = replace(s, '<h3>Your communities</h3>', '<h3>Your communities</h3>{!data.joined.length && <EmptyState kind="joined"/>}');
          s = replace(s, '<small>No other public communities found.</small>', '<EmptyState kind="public"/>');
          s = replace(s, '<small>No circle updates yet.</small>', '<EmptyState kind="circles"/>');
          s = replace(s, '<p>No pending introductions.</p>', '<EmptyState kind="requests"/>');
          // Keep the shared request controls and their API handlers.
          const request = s.indexOf('<article className="nx-card" key={r.id}>', s.indexOf("case 'Requests':"));
          const controls = s.indexOf('<div className="nx-line">', request);
          if (request < 0 || controls < 0 || !s.slice(request,controls).includes('{r.intro}')) throw Error('Review mobile request card');
          s = s.slice(0,request) + '<article className="nx-card nc-request" key={r.id}><RequestInfo request={r}/>' + s.slice(controls);
          break;
        }
        case 'CreateChannelModal.jsx':
        case 'StartDMModal.jsx':
          s = replace(s, '({ onClose })', '({ onClose, onSelectChannel })');
          s = replace(s, '      onClose();', '      onClose();\n      onSelectChannel?.();');
          break;
        case 'AppSettingsModal.jsx':
          s = replace(s, "useState('appearance')", "useState('')");
          s = replace(s, 'onOpenProfile, onClose }', 'onOpenProfile, onClose, onSearch }');
          const start = s.indexOf('<motion.div');
          const body = s.indexOf('{/* Tab Content Body */}',start);
          const footer = s.indexOf('{/* Modal Footer */}',body);
          const end = s.lastIndexOf('</motion.div>');
          if(start<0 || body<start || footer<body || end<footer) throw Error('Review mobile settings');
          s = "import Settings from 'mobile-settings';\n" + s.slice(0,start) +
            '<Settings tabs={tabs} activeTab={activeTab} select={setActiveTab} theme={theme} toggleTheme={onToggleTheme} profile={onOpenProfile} close={onClose} search={onSearch}>' +
            s.slice(body,footer).replace("activeTab === 'calls'", "activeTab === 'notifications'") +
            '</Settings>' + s.slice(end + '</motion.div>'.length);
          for (const marker of ['Chat Font Sizing', 'Clock Time Format']) {
            const anchor = '{/* ' + marker + ' */}';
            const row = s.indexOf('<div style={{', s.indexOf(anchor));
            if (!s.includes(anchor) || row < 0) throw Error('Missing settings row: ' + marker);
            s = s.slice(0, row) + s.slice(row).replace('<div style={{', '<div className="nx-setting-choice" style={{');
          }
          s = replace(s, 'key={size}', 'key={size} aria-pressed={fontSize === size}');
          s = replace(s, 'key={fmt.id}', 'key={fmt.id} aria-pressed={clockFormat === fmt.id}');
          break;
        case 'App.jsx': {
          s = replace(s, '<SocialHub key=', '<SocialHub renderDock={(tab, selectTab) => <Dock bottom go={go} socialTab={tab} selectTab={selectTab}/>} key=');
          s = "import Dock from 'mobile-dock';\n" + s;
          s = "import { Workspace } from 'mobile-dock';\nimport { ConversationFrame } from 'mobile-conversation';\n" + s;
          s = replace(s, 'onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}', "onToggleSidebar={() => go('home')}");
          s = removeMenuButton(s, 'Toggle navigation menu');
          const empty = s.indexOf('>No conversations yet</h2>');
          const start = s.lastIndexOf('<div style={{ flex: 1, display:', empty);
          const end = s.indexOf('</main>', empty);
          if (start < 0 || empty < 0 || end < 0) throw Error('Review mobile home');
          s = s.slice(0,start) + `<Workspace key={user.id} page={page} go={go} open={dockOpen}
            setOpen={setDockOpen} more={() => setIsSettingsModalOpen(true)} />
        )}
      ` + s.slice(end);
          s = replace(s, 'className="chat-main"', 'className={activeChannelId ? "chat-main nc-thread" : "chat-main nx-workspace"}');
          const header=s.indexOf('<ChatHeader');
          const frame=s.lastIndexOf('<>',header);
          const finish=s.indexOf('</>',header);
          if(frame<0 || finish<header || !s.slice(header,finish).includes('<MessageInput />')) throw Error('Review chat frame');
          s=s.slice(0,frame)+'<ConversationFrame>'+s.slice(frame+2,finish)+'</ConversationFrame>'+s.slice(finish+3);
          const drawer=s.indexOf('<div className={`sidebar-container');
          const main=s.indexOf('<main className=',drawer);
          if(drawer<0 || main<drawer) throw Error('Review app layout');
          s=(s.slice(0,drawer)+s.slice(main)).replace(/^import Sidebar .*$/m,'').replace(/^.*const \[isSidebarOpen,.*$/m,'');
          s=replace(s,'closeSidebar={() => setIsSidebarOpen(false)}','closeSidebar={() => setIsSettingsModalOpen(false)}');
          s=replace(s,'<AppSettingsModal','<AppSettingsModal onSearch={() => setIsSearchModalOpen(true)}');
          s = s.replaceAll('setIsProfileModalOpen(true)', "go('profile')");
          s = replace(s, 'if (!user) {', fs.readFileSync(path.join(__dirname, 'back.txt'), 'utf8') + '\n  if (!user) {');
          break;
        }
        case 'MediaPreviewModal.jsx':
          // Android DownloadManager cannot open browser-local blob URLs.
          s = replace(s, 'if (isDownloading) return;', "if (/^https:/i.test(url)) { window.open(url, '_blank'); return; } if (isDownloading) return;");
          break;
        case 'VideoCallModal.jsx':
          s = replace(s, 'onClick={toggleScreenShare}', 'onClick={navigator.mediaDevices?.getDisplayMedia ? toggleScreenShare : () => alert("Screen sharing is unavailable on this device. You can still receive a shared screen.")}');
          break;
        case 'MessageList.jsx': {
          s = "import { DayDivider } from 'mobile-conversation';\n" + s;
          s = replace(s, 'ref={containerRef}', 'className="nc-messages" ref={containerRef}');
          s = replace(s, "<div ref={bottomRef} style={{ height: '20px' }} />",
            '<div ref={bottomRef} className="nc-scroll-end" aria-hidden="true" />');
          s = replace(s, '<MessageItem ', '<React.Fragment key={msg.id}><DayDivider date={msg.createdAt} previous={prevMsg?.createdAt}/><MessageItem ');
          s = s.replace(/(selectionMode=\{selectionMode\}\s*\/>)/, '$1</React.Fragment>');
          const list = "<div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-darkest)' }}>";
          s = replace(s, list, list.replace('<div ', '<div className="nx-message-surface" '));
          break;
        }
        case 'MessageItem.jsx': {
          // Keep the web client's permission checks and action handlers inside a mobile dialog.
          const menu = s.indexOf('{showActions && !showEmojiPicker');
          const first = s.lastIndexOf('<motion.button',s.indexOf('aria-label="Reply to message"'));
          const close = s.indexOf('<ConfirmModal',menu);
          const last = s.lastIndexOf('</motion.div>',close);
          const hover = s.indexOf('onMouseEnter=',s.indexOf('className={`message-item-container'));
          const touch = s.indexOf('onTouchStart=',hover);
          if (hover<0 || touch<hover || menu<touch || first<menu || last<first || close<last)
            throw Error('Review message action menu');
          const buttons = s.slice(first,last).replace(/whileHover=\{\{[^}]+\}\}/g,'');
          s = "import MessageActions from 'mobile-message-actions';\n" +
            s.slice(0,hover) + `tabIndex={0} aria-haspopup="dialog"
            onContextMenu={e=>{e.preventDefault(); if(!selectionMode)setShowActions(true);}}
            onKeyDown={e=>{
              if(e.target===e.currentTarget && !selectionMode && (e.key==='Enter'||e.key===' ')){
                e.preventDefault();setShowActions(true);
              }
            }}
            ` + s.slice(touch,menu) +
            `{showActions && <MessageActions message={message} user={user} onReact={handleReaction} close={()=>setShowActions(false)}>
              ${buttons}
            </MessageActions>}` + s.slice(close);
          s = replace(s, 'if (e.touches.length === 1)', 'if (!selectionMode && !showActions && e.touches.length === 1)');
          s = replace(s, 'const [showEmojiPicker, setShowEmojiPicker] = useState(false);','');
          const avatar = s.indexOf('<motion.div',s.indexOf('onTouchCancel='));
          const bubble = s.indexOf('<div className="message-bubble"');
          const meta = s.indexOf('<div style={{ display:',bubble);
          const quote = s.indexOf('{message.quote &&',meta);
          const bubbleEnd = s.lastIndexOf('</div>',s.indexOf('{showActions && <MessageActions'));
          if (avatar<0 || bubble<avatar || meta<bubble || quote<meta || bubbleEnd<quote) throw Error('Review message layout');
          s = s.slice(0,avatar) + s.slice(bubble,meta) +
            `{currentChannel?.isGroup && !isOwn && <strong className="nc-sender">{message.sender.username}</strong>}` +
            s.slice(quote,bubbleEnd) +
            '<div className="nc-receipt"><time dateTime={message.createdAt}>{timeString}</time>{receiptIcon}</div>' +
            s.slice(bubbleEnd);
          s = replace(s, 'className="message-bubble"', 'className="message-bubble" data-own={isOwn} data-media={!!isMediaOnly}');
          s = replace(s, "color: '#06B6D4'", "color: '#6366F1'");
          break;
        }
        case 'MessageInput.jsx':
          s = "import { conversationName } from 'mobile-conversation';\nimport { RiAddLine as MobilePlus } from 'react-icons/ri';\n" + s;
          s = replace(s, '<RiAttachment2 size={20}', '<MobilePlus size={22}');
          s = replace(s, '"Type a message..."', '"Message " + conversationName(currentChannel,user.username).split(" ")[0] + "…"');
          s = replace(s, "{ icon: RiFileTextFill, label: 'Document'", `{ icon: RiEmotionHappyLine, label:'Emoji', action:'emoji' },
                { icon: RiMicFill, label:'Voice message', action:'voice' },
                { icon: RiFileTextFill, label: 'Document'`);
          s = replace(s, 'if (item.accept && fileInputRef.current)', `if(item.action==='emoji') setShowEmojiPicker(true);
                    else if(item.action==='voice' && !isRecording) startRecording();
                    else if (item.accept && fileInputRef.current)`);
          break;
        case 'ChatHeader.jsx': {
          const start=s.indexOf('const getDMName');
          const actions=s.indexOf('<button className="btn-icon" onClick={onOpenSearch}');
          const dialogs=s.indexOf('<AnimatePresence>',actions);
          const end=s.lastIndexOf('</button>',dialogs);
          if(start<0 || actions<start || end<actions || dialogs<end) throw Error('Review mobile chat controls');
          s = "import { ConversationHeader } from 'mobile-conversation';\n" + s.slice(0,start) +
            `return (<div className="nc-thread-top">
              <ConversationHeader key={channel.id} channel={channel} onlineUsers={onlineUsers} user={user} back={onToggleSidebar}>
            ` + s.slice(actions,end+9) + '</ConversationHeader>' + s.slice(dialogs);
          s = replace(s, '<button className="btn-icon" onClick={onOpenSearch}', [
            '<button className="btn-icon" aria-label="Notifications" onClick={onToggleNotifications}><RiNotification3Fill size={18}/></button>',
            '{!channel.isGroup && <><button className="btn-icon" aria-label="Voice call" onClick={() => startCall(channel.id, false)}><RiPhoneFill size={18}/></button>',
            '<button className="btn-icon" aria-label="Video call" onClick={() => startCall(channel.id, true)}><RiVideoChatFill size={18}/></button></>}',
            '<button className="btn-icon" onClick={onOpenSearch}'
          ].join('\n'));
          break;
        }
      }
      return { contents: s, loader: 'jsx' };
    });
  }
};
async function pack() {
  const result = await esbuild.build({
    absWorkingDir: __dirname, entryPoints: ['entry.jsx'], bundle: true,
    alias: { 'react-dom': path.resolve(client, '../node_modules/react-dom'), react: path.resolve(client, '../node_modules/react') },
    write: false, minify: true, target: ['chrome100','safari16'], outdir: 'output',
    nodePaths: [path.resolve(client, '../node_modules')], plugins: [mobile],
    define: {
      'process.env.NODE_ENV': '"production"',
      'process.env.NEXT_PUBLIC_API_URL': JSON.stringify(process.env.EXPO_PUBLIC_API_URL || extra.API_URL),
      'process.env.NEXT_PUBLIC_SOCKET_URL': JSON.stringify(process.env.EXPO_PUBLIC_SOCKET_URL || extra.SOCKET_URL)
    }
  });
  const output = ext => result.outputFiles.find(f => f.path.endsWith(ext)).text;
  const js = output('.js').replace(/<\/script/gi, '<\\/script');
  const css = output('.css');
  const digest = require('node:crypto').createHash('sha256').update(js).digest('base64');
  if (!css.includes('data-theme') || !js.includes('mobileSession')) throw Error('Missing styles or auth adapter');
  const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-' + digest + '\'; style-src \'unsafe-inline\' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; connect-src https: wss: blob:; img-src https: data: blob:; media-src https: data: blob:; worker-src blob:; base-uri \'none\'; form-action \'none\'">' +
    '<style>' + css + '</style></head><body><div id="root"></div><script>' + js + '</script></body></html>';
  fs.writeFileSync(path.join(__dirname, 'client.generated.json'), JSON.stringify({html}));
  console.log('Packed NexChat web interface', Buffer.byteLength(html), 'bytes');
}
pack().catch(err => { console.error(err); process.exitCode = 1; });
