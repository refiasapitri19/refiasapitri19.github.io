'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export function Gallery({ images, ui, title, label }) {
  const dialog = useRef(null);
  const heading = useId();
  const [index, setIndex] = useState(0);
  const image = images[index];
  const hasMultiple = images.length > 1;

  function open(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    setIndex(0);
    dialog.current.showModal();
  }

  function move(step) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  return (
    <>
      <a className="text-link" href={`/media/${images[0].file}`} onClick={open} aria-label={`${label} — ${title}`}>
        {label} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <dialog
        className="media-dialog"
        ref={dialog}
        aria-labelledby={heading}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={(event) => {
          if (!hasMultiple) return;
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <h2 id={heading}>{title}</h2>
            <button className="icon-button" type="button" onClick={() => dialog.current.close()} aria-label={ui.close} autoFocus>
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <figure>
            <div className="dialog-image">
              <Image src={`/media/${image.file}`} width={image.width} height={image.height} alt={image.alt} />
            </div>
            {hasMultiple && <figcaption>{image.alt}</figcaption>}
          </figure>
          {hasMultiple && (
            <div className="dialog-pagination">
              <button className="icon-button" type="button" onClick={() => move(-1)} aria-label={ui.prev}><ArrowLeft size={18} aria-hidden="true" /></button>
              <span aria-live="polite">{index + 1} / {images.length}</span>
              <button className="icon-button" type="button" onClick={() => move(1)} aria-label={ui.next}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
