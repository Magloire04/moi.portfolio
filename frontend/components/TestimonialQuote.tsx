import type { Locale, Testimonial } from '@/lib/types';

export function TestimonialQuote({
  testimonial,
  locale,
}: {
  testimonial: Testimonial;
  locale: Locale;
}) {
  return (
    <blockquote>
      <p className="lead">{testimonial.quote[locale]}</p>
      <footer>
        <span>{testimonial.authorName}</span>
        {testimonial.authorRole && <span>, {testimonial.authorRole}</span>}
        {testimonial.authorCompany && <span>, {testimonial.authorCompany}</span>}
      </footer>
    </blockquote>
  );
}
