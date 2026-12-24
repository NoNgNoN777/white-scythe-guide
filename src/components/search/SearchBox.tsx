import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { getItem } from '../../data/items';
import { search, SEARCH_GROUPS, type SearchEntry } from '../../lib/search';
import { ItemIcon } from '../icons/ItemIcon';

/** ช่องค้นหาบนหัวเว็บ จอเล็กเป็นปุ่มแว่นขยายที่กางช่องเต็มความกว้าง */
export function SearchBox() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = search(query);
  const showResults = open && query.trim().length >= 2;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  useEffect(() => {
    document.getElementById(`search-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const close = () => {
    setOpen(false);
    inputRef.current?.blur();
  };

  const finish = (entry: SearchEntry) => {
    // ที่อยู่เดิมไม่เกิด hashchange ต้องเลื่อนเอง
    if (window.location.hash === entry.href) {
      document.getElementById(entry.href.split('/').pop()!)?.scrollIntoView();
    }
    setQuery('');
    close();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      // ช่องแบบ search ล้างค่าเองเมื่อกด Esc แล้วจะเปิดกลับ
      event.preventDefault();
      close();
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((index) => (index + step + results.length) % results.length);
    } else if (event.key === 'Enter' && showResults && results[active]) {
      const entry = results[active];
      finish(entry);
      window.location.hash = entry.href;
    }
  };

  return (
    <div
      ref={rootRef}
      className="shrink-0 sm:relative sm:w-80"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label={open ? 'ปิดช่องค้นหา' : 'ค้นหา'}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-obsidian-700 text-gold-200 sm:hidden"
      >
        {open ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
      </button>

      <div
        className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-gold-500/25 bg-obsidian-950 p-3 sm:static sm:block sm:border-0 sm:bg-transparent sm:p-0`}
      >
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gold-400" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="ค้นหาม็อด ไอเทม หรือสถานที่"
            aria-expanded={showResults}
            aria-controls="search-results"
            aria-activedescendant={showResults && results[active] ? `search-option-${active}` : undefined}
            autoComplete="off"
            placeholder="ค้นหาม็อด ไอเทม หรือสถานที่"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className="min-h-10 w-full rounded-lg border border-obsidian-700 bg-obsidian-950 pr-3 pl-9 text-base text-parchment-100 placeholder:text-parchment-400 focus:border-gold-400"
          />
        </div>

        {showResults && (
          <div
            id="search-results"
            role="listbox"
            aria-label="ผลค้นหา"
            className="mt-2 max-h-[70vh] overflow-y-auto rounded-lg border border-obsidian-700 bg-obsidian-900 p-1.5 shadow-2xl sm:absolute sm:right-0 sm:w-[26rem]"
          >
            {results.length === 0 && <p className="px-3 py-3 text-sm text-parchment-300">ไม่พบ ลองพิมพ์ชื่ออังกฤษ</p>}
            {SEARCH_GROUPS.map(({ type, labelTh }) => {
              const group = results.flatMap((entry, index) => (entry.type === type ? [{ entry, index }] : []));
              if (group.length === 0) return null;
              return (
                <div key={type} role="group" aria-label={labelTh}>
                  <p className="px-2 pt-2 pb-1 text-xs font-semibold text-parchment-300">{labelTh}</p>
                  {group.map(({ entry, index }) => (
                    <a
                      key={`${entry.href} ${entry.titleTh}`}
                      id={`search-option-${index}`}
                      role="option"
                      aria-selected={index === active}
                      href={entry.href}
                      onClick={() => finish(entry)}
                      onMouseMove={() => setActive(index)}
                      className={`flex min-h-11 items-center gap-2.5 rounded-md px-2 py-1.5 ${index === active ? 'bg-gold-500/15' : ''}`}
                    >
                      <span aria-hidden="true" className="flex w-7 shrink-0 justify-center">
                        {entry.iconItemId ? (
                          <ItemIcon item={getItem(entry.iconItemId)} size={26} />
                        ) : (
                          <MapPin className="h-5 w-5 text-sky-300" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] leading-snug text-parchment-50">{entry.titleTh}</span>
                        <span className="block truncate text-xs text-parchment-300">{entry.subtitle}</span>
                      </span>
                    </a>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
