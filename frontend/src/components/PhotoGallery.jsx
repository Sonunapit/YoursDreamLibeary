import { useRef, useState } from 'react';
import { photos } from '../../data/photos.js';

export default function PhotoGallery() {
  const dialog = useRef(null);
  const [active, setActive] = useState(photos[0]);
  const open = (photo) => { setActive(photo); dialog.current.showModal(); };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {photos.map((p) => (
          <button key={p.src} type="button" onClick={() => open(p)} className="!w-full overflow-hidden !rounded-2xl !bg-plum !p-0 text-left !text-white">
            <img src={p.src} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <span className="block p-3 text-sm font-semibold">{p.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={active.title} className="m-auto w-[95vw] max-w-4xl rounded-2xl bg-black p-3 text-white backdrop:bg-black/80">
        <img src={active.src} alt={active.title} className="mx-auto max-h-[75vh] w-auto rounded-xl" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p>{active.title}</p>
          <button type="button" className="!w-auto" onClick={() => dialog.current.close()}>Band karo</button>
        </div>
      </dialog>
    </>
  );
}
