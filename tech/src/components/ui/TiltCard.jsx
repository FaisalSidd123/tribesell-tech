import React, { useState } from 'react';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

export function TiltCard({ children, className = '', maxTilt = 4 }) {
  const reduced = useReducedMotionPref();
  const [style, setStyle] = useState({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)' });

  const handleMove = (e) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - py) * 2 * maxTilt;
    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
