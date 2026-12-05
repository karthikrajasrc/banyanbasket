import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function CategoryShortcuts() {
  const { roots } = useCatalog();
  const shortcutsRef = useRef(null);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const shortcuts = [
    { id: 'shop-all', label: 'Shop All', to: '/collections/all', shopAll: true },
    ...roots.map((collection) => ({
      id: collection._id,
      label: collection.name,
      imageUrl: collection.collectionImageUrl || collection.imageUrl,
      to: `/collections/${collection.slug}`,
    })),
  ];

  useEffect(() => {
    const element = shortcutsRef.current?.querySelector('.category-shortcuts');
    if (!element) return undefined;

    const updateScrollCue = () => {
      setCanScrollRight(
        element.scrollWidth > element.clientWidth + 1
        && element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
      );
    };

    updateScrollCue();
    element.addEventListener('scroll', updateScrollCue, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollCue);
    resizeObserver.observe(element);
    return () => {
      element.removeEventListener('scroll', updateScrollCue);
      resizeObserver.disconnect();
    };
  }, [shortcuts.length]);

  const scrollRight = () => {
    const element = shortcutsRef.current?.querySelector('.category-shortcuts');
    element?.scrollBy({
      left: element.clientWidth * 0.75,
      behavior: 'smooth',
    });
  };

  return (
    <div
      ref={shortcutsRef}
      className={`category-shortcuts-wrap${canScrollRight ? ' can-scroll-right' : ''}`}
    >
      <Reveal
        as="nav"
        className="category-shortcuts rev-stagger"
        aria-label="Shop categories"
      >
        {shortcuts.map((shortcut) => (
          <Link className="category-shortcut" key={shortcut.id} to={shortcut.to}>
            <span className="category-icon">
              {shortcut.shopAll ? (
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="7" y="7" width="14" height="14" rx="3" />
                  <rect x="27" y="7" width="14" height="14" rx="3" />
                  <rect x="7" y="27" width="14" height="14" rx="3" />
                  <rect x="27" y="27" width="14" height="14" rx="3" />
                </svg>
              ) : shortcut.imageUrl ? (
                <img src={shortcut.imageUrl} alt="" width="64" height="64" loading="lazy" />
              ) : null}
            </span>
            <span>{shortcut.label}</span>
          </Link>
        ))}
      </Reveal>
      {canScrollRight && (
        <button
          className="category-scroll-cue"
          type="button"
          aria-label="Scroll to more categories"
          onClick={scrollRight}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
