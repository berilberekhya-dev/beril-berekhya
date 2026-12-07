'use client';
import { useEffect, useRef, useState } from 'react';

/** A fallback for visitors without a mail app: copy the address in one tap. */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement('textarea');
      field.value = email; field.setAttribute('readonly', ''); field.style.position = 'fixed'; field.style.opacity = '0';
      document.body.appendChild(field); field.select();
      try { document.execCommand('copy'); } finally { field.remove(); }
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };
  return <button type="button" className={className} onClick={copy} data-copied={copied}>
    <span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
    <span className="sr-only">Copy email address</span>
    <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
  </button>;
}
