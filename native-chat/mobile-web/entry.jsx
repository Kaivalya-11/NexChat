import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../client/src/index.css';
import App from '../../client/src/App';
import './phone.css';
import './screens.css';
import './conversation.css';
import './social.css';
import './motion.css';

const post = (type, value) => window.ReactNativeWebView.postMessage(JSON.stringify({type, value}));
let token = null;
const root = createRoot(document.getElementById('root'));
window.mobileSession = {
  read: () => token,
  write(value) {
    token = value;
    post('session', value);
  },
};
window.mobileBack = () => window.dispatchEvent(new Event('mobile-back'));
window.startNexChat = value => {
  delete window.startNexChat;
  token = value;
  new MutationObserver(() => post('theme', document.documentElement.dataset.theme))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  root.render(<App />);
};
window.addEventListener('load', () => { if (window.startNexChat) post('ready'); }, {once:true});
if (window.ReactNativeWebView) post('ready');
