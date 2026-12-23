import React, { useEffect, useRef } from 'react';

/**
 * Custom grey dot cursor inspired by the Krung Travel editorial template.
 * 26px dot -> 38px on hover -> 44px hollow dark ring on press.
 * Hidden automatically on touch devices.
 */
export default function CustomCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return;

    document.body.classList.add('has-custom-cursor');
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const onDown = () => el.classList.add('down');
    const onUp = () => el.classList.remove('down');
    const onOver = (e) => {
      const clickable = e.target.closest('a,button,input,select,textarea,[role="button"],.cursor-pointer');
      el.classList.toggle('hov', !!clickable);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('pointerover', onOver);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerover', onOver);
    };
  }, []);

  return <div ref={ref} className="b3-cursor" style={{ transform: 'translate(-100px, -100px)' }} aria-hidden="true" />;
}
