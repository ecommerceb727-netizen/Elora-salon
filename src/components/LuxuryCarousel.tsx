import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';

interface LuxuryCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string;
  desktopColumns?: 1 | 2 | 3 | 4;
  tabletColumns?: 1 | 2;
  ariaLabel: string;
  controlsClassName?: string;
}

export function LuxuryCarousel<T>({
  items,
  renderItem,
  keyExtractor,
  desktopColumns = 3,
  tabletColumns = 2,
  ariaLabel,
  controlsClassName = '',
}: LuxuryCarouselProps<T>) {
  const [cols, setCols] = useState<number>(desktopColumns);
  const [startIndex, setStartIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth < 640) {
        setCols(1);
      } else if (window.innerWidth < 1024) {
        setCols(Math.min(tabletColumns, items.length));
      } else {
        setCols(Math.min(desktopColumns, items.length));
      }
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, [desktopColumns, tabletColumns, items.length]);

  const maxStart = Math.max(0, items.length - cols);

  useEffect(() => {
    if (startIndex > maxStart) {
      setStartIndex(maxStart);
    }
  }, [maxStart, startIndex]);

  const next = useCallback(() => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  }, [maxStart]);

  const prev = useCallback(() => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  }, [maxStart]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const pageCount = maxStart + 1;

  return (
    <div
      className="relative"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `translateX(-${(startIndex * 100) / cols}%)`,
          }}
        >
          {items.map((item, index) => (
            <div
              key={keyExtractor(item)}
              style={{flex: `0 0 ${100 / cols}%`}}
              className="px-3 box-border"
            >
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Controls */}
      {pageCount > 1 && (
        <div className={`mt-8 flex items-center justify-between gap-4 px-3 ${controlsClassName}`}>
          <div className="flex items-center gap-2">
            {Array.from({length: pageCount}).map((_, idx) => {
              const active = idx === startIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Show position ${idx + 1} of ${pageCount}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[#29221F]' : 'w-2 bg-[#29221F]/25 hover:bg-[#B69A70]'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${ariaLabel}`}
              className="w-10 h-10 flex items-center justify-center bg-[#FFFFFF] border border-[#E8DDD0] text-[#29221F] hover:border-[#29221F] hover:bg-[#29221F] hover:text-[#FFFFFF] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${ariaLabel}`}
              className="w-10 h-10 flex items-center justify-center bg-[#FFFFFF] border border-[#E8DDD0] text-[#29221F] hover:border-[#29221F] hover:bg-[#29221F] hover:text-[#FFFFFF] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
