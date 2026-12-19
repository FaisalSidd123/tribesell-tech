import React from 'react';

// Intentionally hidden until real verified client quotes are provided.
// Add real quotes here and render <Testimonials /> in App.jsx when ready.
const REAL_TESTIMONIALS = [];

export default function Testimonials() {
  if (!REAL_TESTIMONIALS.length) return null;

  return (
    <section
      id="testimonials"
      className="bg-[#F2EEE8] text-[#0B1220] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {REAL_TESTIMONIALS.map((item) => (
          <blockquote
            key={item.author}
            className="card-light rounded-[24px] p-7 flex flex-col justify-between"
          >
            <p className="text-[16px] text-[#0B1220] leading-relaxed">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-6 pt-4 border-t border-[#0B1220]/8">
              <p className="font-display font-bold text-sm text-[#0B1220]">
                {item.author}
              </p>
              <p className="text-xs text-[#5B6577]">{item.company}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
