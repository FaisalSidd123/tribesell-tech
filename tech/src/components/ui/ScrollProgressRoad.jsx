import React, { useEffect, useState } from 'react';
import { TinyCarIcon } from './CarLineArt';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

export function ScrollProgressRoad() {
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const p = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(p);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] pointer-events-none bg-[#0B1220]/90"
      aria-hidden="true"
    >
      {/* Dashed road centre line */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to right, #FFFFFF 0px, #FFFFFF 6px, transparent 6px, transparent 14px)',
        }}
      />
      {/* Driven progress highlight */}
      <div
        className="absolute left-0 top-0 bottom-0"
        style={{
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #23718F 0%, #3A9BBE 75%, #EA4A5E 100%)',
        }}
      />
      {/* Tiny car riding the progress road */}
      {!reduced && (
        <div
          className="absolute top-[1.5px] -translate-y-1/2 -translate-x-1/2 will-change-transform"
          style={{
            left: `clamp(10px, ${progress * 100}%, calc(100% - 10px))`,
          }}
        >
          <TinyCarIcon className="w-[18px] h-[10px] drop-shadow-[0_1px_4px_rgba(58,155,190,0.8)]" />
        </div>
      )}
    </div>
  );
}
