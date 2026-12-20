import { useEffect, useRef, useState } from 'react';

/**
 * ورود نرم هنگام اسکرول: با IntersectionObserver نمایان می‌شود، فقط یک بار.
 * بدون پشتیبانی IO (یا در رندر سرور) بلافاصله و بدون حرکت نمایان است تا
 * محتوا هرگز پشت انیمیشن گیر نکند؛ transform/opacity انیمیت می‌شوند تا
 * layout نلرزد و با prefers-reduced-motion همه‌چیز ثابت می‌ماند.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const Root = Tag;
  return (
    <Root
      ref={ref}
      className={`reveal${shown ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Root>
  );
}
