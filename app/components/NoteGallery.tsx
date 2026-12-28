"use client";

import { useRef, useState, type KeyboardEvent, type UIEvent } from "react";
import type { GalleryImage } from "./note-layout";

export function NoteGallery({ images }: { images: GalleryImage[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = images.length;

  function goTo(index: number) {
    const el = rail.current;
    if (!el) return;
    const target = Math.max(0, Math.min(count - 1, index));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduced ? "instant" : "smooth" });
    setActive(target);
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (el.clientWidth) setActive(Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / el.clientWidth))));
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") { event.preventDefault(); goTo(active - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(active + 1); }
    if (event.key === "Home") { event.preventDefault(); goTo(0); }
    if (event.key === "End") { event.preventDefault(); goTo(count - 1); }
  }

  return (
    <section className="photo-note-gallery" aria-label="图文笔记图片" aria-roledescription="图片轮播">
      <div className="photo-note-stage">
        <div ref={rail} className="photo-note-rail" onScroll={handleScroll} onKeyDown={handleKeys} tabIndex={0} aria-label="左右滑动浏览图片">
          {images.map((img, index) => (
            <div className="photo-note-slide" key={img.src} role="group" aria-label={`第 ${index + 1} 张，共 ${count} 张`} aria-hidden={index !== active}>
              <a href={img.src} target="_blank" rel="noreferrer" tabIndex={active === index ? 0 : -1} aria-label={`查看原图：${img.alt}`}>
                <img src={img.src} alt={img.alt || `图片 ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} decoding="async" draggable={false} />
              </a>
            </div>
          ))}
        </div>
        <span className="photo-note-counter" aria-live="polite" aria-atomic="true">{active + 1} / {count}</span>
        {count > 1 && <>
          <button type="button" className="photo-note-arrow is-prev" aria-label="上一张" onClick={() => goTo(active - 1)} disabled={active === 0}>‹</button>
          <button type="button" className="photo-note-arrow is-next" aria-label="下一张" onClick={() => goTo(active + 1)} disabled={active === count - 1}>›</button>
        </>}
      </div>
      {count > 1 && (
        <div className="photo-note-thumbs" aria-label="图片缩略图">
          {images.map((img, index) => (
            <button type="button" key={img.src} aria-label={`查看第 ${index + 1} 张：${img.alt}`} aria-pressed={active === index} onClick={() => goTo(index)}>
              <img src={img.src} alt="" loading="lazy" decoding="async" />
              <span>{index + 1}</span>
            </button>
          ))}
        </div>
      )}
      <p className="photo-note-gallery-caption">{images[active]?.caption || images[active]?.alt || ""}<span> · 点击图片查看原图</span></p>
    </section>
  );
}
