'use client';

import { useEffect, useState } from 'react';

/**
 * The site keeps its data in localStorage, so the interactive tree is mounted
 * on the client only. This keeps prerendering deterministic while preserving
 * the original single-page behaviour.
 *
 * Note: Browser extensions (e.g. CZ Shortcut) may inject `cz-shortcut-listen`
 * into the <body> tag, causing React hydration mismatch. We clean it up here.
 */
export default function AppShell({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Remove browser extension-injected attributes that cause hydration mismatch
    if (typeof window !== 'undefined') {
      document.body.removeAttribute('cz-shortcut-listen');
    }
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex items-center gap-3">
          <img src="/logo/logo PU.png" alt="" className="h-8 w-8 object-contain opacity-70" />
          <span className="text-sm font-medium text-[#2D3E6E]">DPUPR PPU</span>
        </div>
      </div>
    );
  }

  return <div className="app-root">{children}</div>;
}
