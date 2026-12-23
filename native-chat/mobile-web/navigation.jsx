import React from 'react';
const router = { replace(path) { window.dispatchEvent(new CustomEvent('route', { detail: path })); } };
export const useRouter = () => router;
export default function Link({ href, children, onClick, ...props }) {
  return <a {...props} href={href} onClick={event => {
    event.preventDefault();
    onClick?.(event);
    router.replace(href);
  }}>{children}</a>;
}
