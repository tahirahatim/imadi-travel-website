'use client';

import { useState } from 'react';
import { testimonials } from '@/data/content';

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];
  return <section className="testimonial-shell shell" aria-label="Guest reviews" data-reveal>
    <div className="testimonial-mark" aria-hidden="true">“</div><div className="testimonial-body"><span className="eyebrow"><i />A NOTE FROM A GUEST · {item.trip.toUpperCase()}</span><blockquote>{item.quote}</blockquote><div className="testimonial-by"><span>— {item.author}</span><div className="testimonial-controls"><button type="button" aria-label="Previous review" onClick={() => setActive((active + testimonials.length - 1) % testimonials.length)}>←</button><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(testimonials.length).padStart(2, '0')}</span><button type="button" aria-label="Next review" onClick={() => setActive((active + 1) % testimonials.length)}>→</button></div></div></div>
  </section>;
}
