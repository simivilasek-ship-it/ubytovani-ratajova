import { useRef, useState, type TouchEvent } from "react";

const photos: [string, string, number, number][] = [
  ["20151118_123421", "Rodinný dům Ubytování Ratajová ve Strkově", 900, 1800],
  ["20180201_141622", "Pokoj s dvoulůžkem a samostatnou postelí", 900, 1800],
  ["20260124_102943", "Menší pokoj s postelí", 393, 698],
  ["20151117_175806", "Chodba s dřevěnou podlahou a výhledem do pokoje", 900, 1800],
  ["20180201_141914", "Kuchyň s jídelním stolem", 900, 1800],
  ["20151117_175910", "Koupelna s umyvadlem, WC a bidetem", 900, 1800],
];

const base =
  typeof document === "undefined"
    ? "./"
    : (document.getElementById("root")?.dataset.path ?? "./");

export function Photo({
  id,
  className = "",
  priority = false,
  sizes = "100vw",
}: {
  id: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [file, description, small, full] = photos[id];
  return (
    <img
      src={`${base}foto/IMG_${file}.webp`}
      srcSet={`${base}foto/IMG_${file}-900.webp ${small}w, ${base}foto/IMG_${file}.webp ${full}w`}
      sizes={sizes}
      alt={description}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

export function useSwipe(move: (delta: number) => void) {
  const start = useRef<React.Touch | null>(null);
  return {
    onTouchStart(e: TouchEvent) {
      start.current = e.touches.length === 1 ? e.touches[0] : null;
    },
    onTouchEnd(e: TouchEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;
      const end = e.changedTouches[0];
      const dx = end.clientX - origin.clientX;
      if (
        Math.abs(dx) >
        Math.max(50, 1.5 * Math.abs(end.clientY - origin.clientY))
      )
        move(dx < 0 ? 1 : -1);
    },
  };
}

export type Viewer = { open: (id: number) => void };
export function Lightbox({
  id,
  change,
  close,
}: {
  id: number;
  change: (id: number) => void;
  close: () => void;
}) {
  const move = (step: number) =>
    change((id + step + photos.length) % photos.length);
  const swipe = useSwipe(move);
  return (
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onClose={close}
      aria-label="Fotogalerie"
      {...swipe}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      className="m-auto bg-transparent text-white backdrop:bg-black/90"
    >
      <button
        className="ml-auto block size-12 text-3xl"
        aria-label="Zavřít"
        onClick={close}
      >
        ×
      </button>
      <Photo
        id={id}
        className="mx-auto max-h-[72dvh] max-w-[92vw] object-contain"
      />
      <p className="mt-3 text-center">{photos[id][1]}</p>
      <div className="flex items-center justify-between gap-5">
        <button
          aria-label="Předchozí"
          className="size-12 text-3xl"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <span aria-live="polite">
          {id + 1} / {photos.length}
        </span>
        <button
          aria-label="Další"
          className="size-12 text-3xl"
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
    </dialog>
  );
}

function Shot({
  id,
  open,
  className,
  sizes,
}: Viewer & { id: number; className: string; sizes: string }) {
  return (
    <button
      className={`block min-h-0 w-full cursor-zoom-in overflow-hidden rounded-xl ${className}`}
      onClick={() => open(id)}
    >
      <Photo
        id={id}
        sizes={sizes}
        className="size-full object-cover motion-safe:transition-transform duration-500 hover:scale-105"
      />
    </button>
  );
}

// OVĚŘIT: počet a vybavení kuchyní, počet koupelen s WC
const shared = [
  {
    id: 4,
    title: "Tři společné kuchyně",
    text: "Sporák s troubou, lednice, mikrovlnka, rychlovarná konvice a jídelní stůl.",
  },
  {
    id: 5,
    title: "Tři koupelny s WC",
    text: "Koupelny jsou společné pro hosty. Na fotce vidíte jednu z nich, s umyvadlem, WC a bidetem.",
  },
  {
    id: 3,
    title: "Neprůchozí pokoje",
    text: "Do pokoje se chodí přímo z chodby. Nikdo vám neprochází přes pokoj.",
  },
];

export function Rooms({ open }: Viewer) {
  return (
    <section id="pokoje" className="wrap space-section">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h2>Pokoje a zázemí</h2>
          <p className="lead">
            Pokoj máte pro sebe, kuchyně a koupelny sdílíte s ostatními hosty.
          </p>
        </div>
        <button className="btn-outline" onClick={() => open(0)}>
          Všechny fotky ({photos.length})
        </button>
      </div>
      <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-[5%]">
        <div className="grid h-[clamp(230px,48vw,480px)] grid-cols-[2.1fr_1fr] gap-2 lg:h-[clamp(370px,32vw,490px)] lg:gap-4">
          <Shot id={1} open={open} className="h-full" sizes="(min-width: 1024px) 40vw, 62vw" />
          <Shot id={2} open={open} className="h-full" sizes="(min-width: 1024px) 40vw, 62vw" />
        </div>
        {/* OVĚŘIT: kapacita, nábytek, Wi-Fi a TV */}
        <div>
          <h3>Pokoje pro 1 až 3 osoby</h3>
          <p className="mt-3 text-muted">
            Vyberete si jednolůžkový, dvoulůžkový nebo třílůžkový pokoj. Celý
            dům má místo pro 19 hostů, takže se k nám vejde i pracovní parta.
          </p>
          <ul className="plain mt-5">
            <li>Postel, noční stolek, skříň a židle</li>
            <li>Povlečení v ceně</li>
            <li>Wi-Fi a televize</li>
          </ul>
          <a className="btn mt-7" href="#kontakt">
            Zeptat se na volný pokoj
          </a>
        </div>
      </div>
      <div className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3">
        {shared.map(({ id, title, text }) => (
          <article key={id}>
            <Shot id={id} open={open} className="aspect-[3/2]" sizes="(min-width: 768px) 30vw, 92vw" />
            <h3 className="mt-5">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
