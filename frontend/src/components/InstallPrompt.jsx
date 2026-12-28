import { useEffect, useState } from 'react';

const KEY = 'install-dismissed-at';
const WEEK = 7 * 24 * 60 * 60 * 1000;

// event React ke load hone se pehle aa sakta hai, isliye yahin pakad lete hain
let savedEvent = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  savedEvent = e;
  window.dispatchEvent(new Event('can-install'));
});

const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
const isIos = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);
const recentlyClosed = () => {
  try { return Date.now() - Number(localStorage.getItem(KEY)) < WEEK; } catch { return false; }
};

export default function InstallPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isInstalled() || recentlyClosed()) return undefined;
    const open = () => setShow(true);
    const done = () => setShow(false);
    if (savedEvent || isIos()) open();
    window.addEventListener('can-install', open);
    window.addEventListener('appinstalled', done);
    return () => {
      window.removeEventListener('can-install', open);
      window.removeEventListener('appinstalled', done);
    };
  }, []);

  if (!show) return null;

  const close = () => {
    try { localStorage.setItem(KEY, String(Date.now())); } catch { /* private mode */ }
    setShow(false);
  };

  const install = async () => {
    const event = savedEvent;
    savedEvent = null; // ek event sirf ek baar chalta hai
    await event.prompt();
    const { outcome } = await event.userChoice;
    if (outcome === 'accepted') setShow(false);
    else close();
  };

  return (
    <div role="dialog" aria-labelledby="install-title"
      className="fixed inset-x-3 bottom-24 z-50 rounded-3xl border border-black/10 bg-white p-4 text-black shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-96">
      <div className="flex items-center gap-3">
        <img src="/pwa-192.png" alt="" className="h-14 w-14 rounded-2xl" />
        <div>
          <h2 id="install-title" className="font-bold">YD Library app install karein</h2>
          <p className="text-sm text-black/70">Phone ki home screen se seedha kholein.</p>
        </div>
      </div>
      {isIos() && !savedEvent && <p className="mt-3 text-sm">Safari mein <b>Share</b> button dabayein, phir <b>Add to Home Screen</b> chunein.</p>}
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={close} className="!w-full !bg-pink !text-black">Abhi nahi</button>
        {savedEvent && <button type="button" onClick={install} className="!w-full">Install karein</button>}
      </div>
    </div>
  );
}