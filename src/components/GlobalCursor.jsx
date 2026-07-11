import { useEffect, useRef } from 'react';

export default function GlobalCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (event) => {
      const x = event.clientX;
      const y = event.clientY;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const enlarge = () => cursor.classList.add('cursor-active');
    const shrink = () => cursor.classList.remove('cursor-active');

    document.addEventListener('pointermove', moveCursor);
    document.addEventListener('mouseover', enlarge);
    document.addEventListener('mouseout', shrink);
    return () => {
      document.removeEventListener('pointermove', moveCursor);
      document.removeEventListener('mouseover', enlarge);
      document.removeEventListener('mouseout', shrink);
    };
  }, []);

  return <div ref={cursorRef} className="global-cursor" aria-hidden="true" />;
}
