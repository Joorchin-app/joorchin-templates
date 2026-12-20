import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { image } from '@/lib/images';
import { galleryCopy as t } from '@/content/salon';

/**
 * شبکه گالری + نوربند (lightbox): کلید تصویر، جهت‌دار در RTL؛ کلیدهای
 * کیبورد چپ/راست بین تصاویر جابه‌جا می‌شوند و Esc بسته را می‌بندد.
 */
export default function GalleryGrid({ items, variant = 'page' }) {
  const [current, setCurrent] = useState(null);
  const total = items.length;
  const step = (delta) => setCurrent((index) => (index + delta + total) % total);

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') step(1);
    if (event.key === 'ArrowRight') step(-1);
  }

  return (
    <>
      <div className={`gallery-grid gallery-grid--${variant}`}>
        {items.map((item, index) => (
          <button
            key={item.key}
            type="button"
            className={`gallery-item gallery-${index % 4}`}
            onClick={() => setCurrent(index)}
            aria-label={`${t.view}: ${item.alt}`}
          >
            <img src={image(item.key)} alt={item.alt} loading="lazy" width="800" height="1000" />
            <span aria-hidden="true">
              <Plus size={23} />
            </span>
          </button>
        ))}
      </div>

      <Dialog.Root open={current !== null} onOpenChange={(open) => { if (!open) setCurrent(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="mah-overlay lightbox-overlay" />
          <Dialog.Content className="mah-lightbox" onKeyDown={onKeyDown}>
            <Dialog.Title className="sr-only">{current !== null ? items[current].alt : t.title}</Dialog.Title>
            <Dialog.Description className="sr-only">{t.sub}</Dialog.Description>
            <Dialog.Close className="lightbox-close" aria-label="بستن">
              <X aria-hidden="true" />
            </Dialog.Close>
            {current !== null && (
              <>
                <img src={image(items[current].key)} alt={items[current].alt} width="1200" height="900" />
                <div className="lightbox-controls">
                  <button type="button" onClick={() => step(-1)} aria-label={t.previous}>
                    <ChevronRight aria-hidden="true" />
                  </button>
                  <p>
                    {items[current].alt}
                    <small>
                      {(current + 1).toLocaleString('fa-IR')} از {total.toLocaleString('fa-IR')}
                    </small>
                  </p>
                  <button type="button" onClick={() => step(1)} aria-label={t.next}>
                    <ChevronLeft aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
