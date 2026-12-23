import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { Rooms, Photo, Lightbox } from "./photos";
import "./style.css";

const links = {
  pokoje: "Pokoje",
  cena: "Cena",
  rezervace: "Rezervace",
  lokalita: "Lokalita",
  otazky: "Časté otázky",
  kontakt: "Kontakt",
};
const rate = 250;
const minNights = 10;
const capacity = 19;
const phone = (
  <a className="whitespace-nowrap" href="tel:+420739188464">
    +420 739 188 464
  </a>
);
const email = (
  <a className="whitespace-nowrap" href="mailto:t-buh@seznam.cz">
    t-buh@seznam.cz
  </a>
);
const address = (
  <address className="not-italic">
    Spojovací 365
    <br />
    391 11 Planá nad Lužnicí, Strkov
  </address>
);
const mapQuery = encodeURIComponent(
  "Spojovací 365, 391 11 Planá nad Lužnicí",
);

const icons = {
  bed: "M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600",
  pot: "M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M4 10h16M9 6.500V4M12 6.500V3M15 6.500V4",
  wifi: "M2.500 9.500a14 14 0 0 1 19 0M5.800 13a9 9 0 0 1 12.400 0M9 16.300a4.500 4.500 0 0 1 6 0M12 19.500h.01",
  linen: "M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4",
  phone:
    "M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
};
function Icon({ name, className }: { name: keyof typeof icons; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={icons[name]} />
    </svg>
  );
}
function crowns(n: number) {
  return String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0Kč";
}
function plural(n: number, one: string, few: string, many: string) {
  return `${n}\u00a0${n === 1 ? one : n > 1 && n < 5 ? few : many}`;
}
const nightsLabel = (n: number) => plural(n, "noc", "noci", "nocí");
const personsLabel = (n: number) => plural(n, "osoba", "osoby", "osob");

function Logo() {
  return (
    <a className="logo" href="#uvod">
      Ubytování <b>Ratajová</b>
    </a>
  );
}
function Links() {
  return Object.entries(links).map(([id, label]) => (
    <a key={id} href={"#" + id}>
      {label}
    </a>
  ));
}
function Header() {
  const [expanded, setExpanded] = useState(false);
  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-paper"
      onKeyDown={(e) => {
        if (e.key === "Escape") setExpanded(false);
      }}
    >
      <div className="wrap flex h-18 items-center justify-between gap-4 lg:h-20">
        <Logo />
        <nav
          id="menu"
          aria-label="Hlavní navigace"
          onClick={() => setExpanded(false)}
          className={`${expanded ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-5 border-b border-line bg-paper p-6 font-medium shadow-lg lg:static lg:mr-4 lg:ml-auto lg:flex lg:flex-row lg:gap-[1.9vw] lg:border-0 lg:p-0 lg:text-[15px] lg:shadow-none`}
        >
          <Links />
        </nav>
        <div className="flex items-center gap-3">
          <a className="btn btn-small" href="tel:+420739188464">
            <Icon name="phone" className="size-4" />
            <span className="sm:hidden">Zavolat</span>
            <span className="max-sm:hidden">739 188 464</span>
          </a>
          <button
            id="toggle"
            aria-controls="menu"
            aria-expanded={expanded}
            aria-label="Menu"
            className="grid size-11 place-items-center lg:hidden"
            onClick={() => setExpanded(!expanded)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="size-7"
            >
              <path
                d={
                  expanded ? "M5 5L19 19M5 19L19 5" : "M2 5H22M2 12H22M2 19H22"
                }
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero relative isolate grid items-center">
      <div className="wrap py-10 md:py-16">
        <div className="md:w-[46%]">
          <p className="font-semibold text-olive">Planá nad Lužnicí, Strkov</p>
          <h1 className="mt-4">
            Ubytování
            <br />
            <span className="text-olive">Ratajová</span>
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg text-muted lg:text-xl">
            Klidné ubytování v soukromí. V rodinném domě nabízíme pokoje pro
            jednu až tři osoby.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href="#kontakt">
              Poptat termín
            </a>
            <a className="btn-outline" href="#cena">
              Spočítat cenu
            </a>
          </div>
        </div>
      </div>
      <div className="relative h-[72vw] max-h-[460px] md:absolute md:inset-y-0 md:right-0 md:-z-10 md:h-auto md:max-h-none md:w-[58%]">
        <Photo
          id={0}
          priority
          sizes="(min-width: 768px) 58vw, 100vw"
          className="hero-photo size-full object-cover"
        />
      </div>
    </section>
  );
}
function Amenities() {
  // OVĚŘIT: údaje z inzerátu
  const items: [keyof typeof icons, string][] = [
    ["bed", "Místo pro 19 hostů"],
    ["pot", "Tři vybavené kuchyně"],
    ["wifi", "Wi-Fi a televize"],
    ["linen", "Povlečení v ceně"],
  ];
  return (
    <div className="border-y border-line bg-linen">
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-5 py-7 lg:grid-cols-4">
        {items.map(([icon, label]) => (
          <li
            key={icon}
            className="flex items-center gap-3 font-medium max-sm:text-[15px] max-sm:leading-snug lg:justify-center"
          >
            <Icon name={icon} className="size-7 shrink-0 text-olive" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
function Stepper({
  label,
  value,
  text,
  max,
  change,
}: {
  label: string;
  value: number;
  text: string;
  max: number;
  change: (n: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center justify-between gap-4 border-b border-line py-4"
    >
      <span className="font-medium">{label}</span>
      <span className="flex items-center gap-2">
        <button
          className="step"
          aria-label={label + ": ubrat"}
          disabled={value <= 1}
          onClick={() => change(value - 1)}
        >
          −
        </button>
        <span aria-live="polite" className="w-20 text-center font-semibold">
          {text}
        </span>
        <button
          className="step"
          aria-label={label + ": přidat"}
          disabled={value >= max}
          onClick={() => change(value + 1)}
        >
          +
        </button>
      </span>
    </div>
  );
}
type Persons = { persons: number; setPersons: (n: number) => void };
function Price({ persons, setPersons }: Persons) {
  const [nights, setNights] = useState(14);
  const longStay = nights >= minNights;
  return (
    <section className="bg-forest text-white" id="cena">
      <div className="wrap split space-section items-center">
        <div>
          <h2>Cena ubytování</h2>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            <b className="text-5xl tracking-tight lg:text-6xl">250 Kč</b>
            <span className="text-lg">za osobu a noc</span>
          </p>
          <p className="mt-3 max-w-[44ch] text-white/80">
            Platí při pobytu od 10 nocí. Cenu kratšího pobytu vám řekneme na
            telefonu <span className="text-white underline">{phone}</span>.
          </p>
          {/* OVĚŘIT: povlečení, energie, celoroční provoz */}
          <ul className="plain mt-7">
            <li>Povlečení a energie v ceně</li>
            <li>Wi-Fi, televize, kuchyně i koupelny k dispozici</li>
            <li>Ubytování po celý rok</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-paper p-6 text-ink sm:p-8">
          <h3>Spočítejte si pobyt</h3>
          <div className="mt-3">
            <Stepper
              label="Počet osob"
              value={persons}
              text={personsLabel(persons)}
              max={capacity}
              change={setPersons}
            />
            <Stepper
              label="Počet nocí"
              value={nights}
              text={nightsLabel(nights)}
              max={365}
              change={setNights}
            />
          </div>
          <div
            aria-live="polite"
            className="mt-5 flex min-h-20 items-center justify-between gap-4"
          >
            {longStay ? (
              <>
                <span className="text-[15px] text-muted">
                  {persons} × {nights} × {rate} Kč
                </span>
                <b className="text-4xl tracking-tight">
                  {crowns(persons * nights * rate)}
                </b>
              </>
            ) : (
              <span>
                Pobyt kratší než 10 nocí naceníme individuálně. Zavolejte nebo
                pošlete poptávku.
              </span>
            )}
          </div>
          <a className="btn mt-4 w-full" href="#kontakt">
            Poptat termín
          </a>
        </div>
      </div>
    </section>
  );
}
function Steps() {
  // OVĚŘIT: průběh domluvy a předání
  const steps = [
    ["Napište nebo zavolejte", "Stačí termín, počet osob a kontakt na vás."],
    ["Potvrdíme pokoj", "Ověříme, co je volné, a ozveme se s cenou."],
    ["Přijedete", "Čas příjezdu a předání si domluvíme předem."],
  ];
  return (
    <section className="wrap space-section" id="rezervace">
      <h2>Jak si pobyt domluvíte</h2>
      <p className="lead">Přímo s námi, bez zprostředkovatele.</p>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map(([title, text], i) => (
          <li key={title} className="border-t-2 border-olive pt-5">
            <span className="text-lg font-semibold text-olive">{i + 1}.</span>
            <h3 className="mt-1">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Location() {
  return (
    <section className="border-y border-line bg-linen" id="lokalita">
      <div className="wrap split space-section items-center">
        <div>
          <h2>Kde nás najdete</h2>
          {/* OVĚŘIT: vzdálenost do Tábora */}
          <p className="lead">
            Strkov je část Plané nad Lužnicí v jižních Čechách. Do Tábora je to
            asi 7&nbsp;km.
          </p>
          <div className="mt-7 text-lg font-semibold">{address}</div>
          <a
            className="btn-outline mt-7"
            href={"https://www.google.com/maps/search/?api=1&query=" + mapQuery}
            target="_blank"
            rel="noopener"
          >
            Otevřít v mapách
          </a>
        </div>
        <iframe
          className="h-96 w-full rounded-2xl border border-line"
          loading="lazy"
          title="Mapa ubytování ve Strkově"
          src={`https://maps.google.com/maps?q=${mapQuery}&hl=cs&z=15&output=embed`}
        />
      </div>
    </section>
  );
}
function Faq() {
  // Jen údaje, které už jsou jinde na webu.
  const items: [string, ReactNode][] = [
    [
      "Kolik ubytování stojí?",
      "250 Kč za osobu a noc při pobytu od 10 nocí. Povlečení a energie jsou v ceně.",
    ],
    [
      "Můžu přijet na méně než 10 nocí?",
      <>Zavolejte nám na {phone}. Domluvíme termín i cenu.</>,
    ],
    [
      "Kolik lidí se k vám vejde?",
      "Celkem 19. Pokoje jsou pro jednu, dvě nebo tři osoby.",
    ],
    [
      "Dá se u vás vařit?",
      "Ano. V domě jsou tři vybavené kuchyně, které sdílíte s ostatními hosty.",
    ],
    [
      "Je koupelna na pokoji?",
      "Koupelny jsou společné. Hosté mají k dispozici tři, všechny s WC.",
    ],
    ["Ubytujete mě i v zimě?", "Ano, ubytováváme po celý rok."],
  ];
  return (
    <section className="wrap space-section" id="otazky">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-[7%]">
        <div>
          <h2>Časté otázky</h2>
          <p className="lead">Nenašli jste odpověď? Zavolejte {phone}.</p>
        </div>
        <div className="border-t border-line">
          {items.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="faq">
              <summary>{question}</summary>
              <p className="pb-5 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function isoDay(date: Date) {
  return date.toISOString().slice(0, 10);
}
function Inquiry({ persons, setPersons }: Persons) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [prepared, setPrepared] = useState("");
  const [copied, setCopied] = useState<boolean | null>(null);
  // Set after mount so the prerendered page never carries the build date.
  const [today, setToday] = useState("");
  useEffect(() => {
    const now = new Date();
    setToday(
      isoDay(new Date(now.getTime() - now.getTimezoneOffset() * 60000)),
    );
  }, []);
  const from = arrival || today;
  const tomorrow = from ? isoDay(new Date(Date.parse(from) + 86400000)) : "";
  const nights =
    arrival && departure
      ? Math.round((Date.parse(departure) - Date.parse(arrival)) / 86400000)
      : 0;
  async function copy() {
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const message = Array.from(
      fields,
      ([key, value]) =>
        key +
        ": " +
        (["Od", "Do"].includes(key)
          ? String(value).split("-").reverse().join(".")
          : value),
    ).join("\r\n");
    setPrepared(message);
    setCopied(null);
    window.location.href =
      "mailto:t-buh@seznam.cz?subject=" +
      encodeURIComponent("Poptávka ubytování") +
      "&body=" +
      encodeURIComponent(message);
  }

  return (
    <section className="border-t border-line bg-linen" id="kontakt">
      <div className="wrap space-section grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-[7%]">
        <div>
          <h2>Poptávka a kontakt</h2>
          <p className="lead">
            Napište, kdy chcete přijet a kolik vás bude. Ověříme volný pokoj a
            ozveme se.
          </p>
          <dl className="contact mt-8">
            <dt>Telefon</dt>
            <dd className="text-3xl font-semibold tracking-tight">{phone}</dd>
            <dt>E-mail</dt>
            <dd className="text-lg font-semibold">{email}</dd>
            <dt>Adresa</dt>
            <dd className="font-semibold">{address}</dd>
          </dl>
        </div>
        <form
          onSubmit={prepare}
          className="grid gap-4 rounded-2xl border border-line bg-paper p-6 sm:grid-cols-2 sm:p-8"
        >
          <h3 className="col-span-full">Nezávazná poptávka</h3>
          <label>
            Jméno
            <input name="Jméno" autoComplete="name" required />
          </label>
          <label>
            Telefon
            <input name="Telefon" type="tel" autoComplete="tel" required />
          </label>
          <label className="col-span-full">
            E-mail
            <input name="E-mail" type="email" autoComplete="email" required />
          </label>
          <label>
            Příjezd
            <input
              name="Od"
              type="date"
              min={today}
              onChange={(e) => setArrival(e.target.value)}
              required
            />
          </label>
          <label>
            Odjezd
            <input
              name="Do"
              type="date"
              min={tomorrow}
              onChange={(e) => setDeparture(e.target.value)}
              required
            />
          </label>
          <label className="col-span-full">
            Počet osob
            <select
              name="Osoby"
              value={persons}
              onChange={(e) => setPersons(Number(e.target.value))}
            >
              {Array.from({ length: capacity }, (_, i) => (
                <option key={i} value={i + 1}>
                  {personsLabel(i + 1)}
                </option>
              ))}
            </select>
          </label>
          <p
            aria-live="polite"
            className="col-span-full rounded-lg bg-linen px-4 py-3 empty:hidden"
          >
            {nights > 0 &&
              nightsLabel(nights) +
                ", " +
                personsLabel(persons) +
                ": " +
                (nights >= minNights
                  ? crowns(nights * persons * rate)
                  : "cenu kratšího pobytu vám sdělíme")}
          </p>
          <label className="col-span-full">
            Zpráva (nepovinná)
            <textarea name="Zpráva" rows={3} maxLength={800} />
          </label>
          <button className="btn col-span-full">Připravit e-mail</button>
          <p className="col-span-full text-sm text-muted">
            Otevře se vaše e-mailová aplikace, zprávu v ní odešlete na {email}.
            Web vyplněné údaje nikam neukládá.
          </p>
          {prepared && (
            <div
              role="status"
              className="col-span-full space-y-3 rounded-lg bg-linen p-5"
            >
              <p>
                <b>Poptávka ještě není odeslaná.</b> Odešlete ji ve své e-mailové
                aplikaci. Pokud se neotevřela, zkopírujte text a pošlete ho na{" "}
                {email}.
              </p>
              <pre className="font-[inherit] text-[15px] break-words whitespace-pre-wrap">
                {prepared}
              </pre>
              <button
                type="button"
                className="font-semibold text-olive underline underline-offset-4"
                onClick={copy}
              >
                {copied ? "Zkopírováno" : "Zkopírovat text"}
              </button>
              {copied === false && (
                <p>Kopírování se nepovedlo. Označte text a zkopírujte ho ručně.</p>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="bg-forest text-white max-md:pb-20">
      <div className="wrap py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_auto]">
          <div className="space-y-4">
            <Logo />
            <div className="text-white/80">{address}</div>
          </div>
          <div className="flex flex-col items-start gap-2">
            {phone}
            {email}
          </div>
          <nav
            aria-label="Navigace v patičce"
            className="grid grid-cols-2 gap-x-10 gap-y-2"
          >
            <Links />
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-sm text-white/80">
          <span>© Ubytování Ratajová</span>
        </div>
      </div>
    </footer>
  );
}
function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-2 gap-3 border-t border-line bg-paper p-3 md:hidden">
      <a className="btn-outline" href="tel:+420739188464">
        Zavolat
      </a>
      <a className="btn" href="#kontakt">
        Poptat termín
      </a>
    </div>
  );
}
export function App() {
  const [photo, setPhoto] = useState<number | null>(null);
  const [persons, setPersons] = useState(2);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Amenities />
        <Rooms open={setPhoto} />
        <Price persons={persons} setPersons={setPersons} />
        <Steps />
        <Location />
        <Faq />
        <Inquiry persons={persons} setPersons={setPersons} />
      </main>
      <Footer />
      <MobileBar />
      {photo !== null && (
        <Lightbox id={photo} change={setPhoto} close={() => setPhoto(null)} />
      )}
    </>
  );
}
if (typeof document !== "undefined") {
  const root = document.getElementById("root")!;
  if (root.firstElementChild) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}
