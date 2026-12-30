import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type KeyboardEvent, type TouchEvent, useRef, useState } from "react";
import type { Photo } from "../data/gallery";

/** Pixels a finger must travel sideways to change the photo */
const SWIPE_DISTANCE = 50;

/** A mosaic of photos. Each one opens full size, with buttons, arrow keys or a swipe to move on. */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  function open(position: number) {
    setIndex(position);
    dialog.current?.showModal();
  }

  const close = () => dialog.current?.close();

  function move(step: number) {
    setIndex((current) => (current === null ? null : (current + step + photos.length) % photos.length));
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  function onTouchStart({ touches }: TouchEvent) {
    // Two fingers are zooming, not swiping.
    touchStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  }

  function onTouchEnd({ changedTouches }: TouchEvent) {
    if (!touchStart.current) return;
    const x = changedTouches[0].clientX - touchStart.current.x;
    const y = changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(x) > SWIPE_DISTANCE && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  }

  return (
    <>
      <ul className="photos">
        {photos.map((item, position) => (
          <li key={item.src}>
            <button type="button" onClick={() => open(position)}>
              <img src={item.src} alt={item.alt} style={{ objectPosition: item.focus }} loading="lazy" />
              <span>{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        // Anything that is not the photo or a button is background.
        onClick={(event) => !(event.target as Element).closest("img, button, p") && close()}
      >
        {photo && (
          <>
            <button type="button" className="viewer-close" aria-label="Close" onClick={close}>
              <X aria-hidden />
            </button>
            <button type="button" className="viewer-previous" aria-label="Previous photo" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden />
            </button>
            <img key={photo.large} src={photo.large} alt={photo.alt} />
            <button type="button" className="viewer-next" aria-label="Next photo" onClick={() => move(1)}>
              <ChevronRight aria-hidden />
            </button>
            <p aria-live="polite">
              {photo.caption}
              <span>
                {index! + 1} of {photos.length}
              </span>
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
