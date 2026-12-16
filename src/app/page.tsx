import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { links, nav, projects, recentEvents, reviews, services, site, stats } from "@/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <Media />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-night/80 backdrop-blur-lg">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-white">
          {site.name}
        </a>

        <nav className="hidden items-center gap-7 text-sm text-mist md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-white">
              {n.label}
            </a>
          ))}
          <details className="relative">
            <summary className="transition hover:text-white">Pay ▾</summary>
            <div className="card absolute right-0 mt-3 w-52 p-1.5 shadow-2xl">
              <a href={links.customerPortal} className="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white">
                Customer portal
              </a>
              <a href={links.payByCard} className="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white">
                Pay by card
              </a>
            </div>
          </details>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#book" className="btn-primary hidden py-2 sm:inline-flex">
            Book a call
          </a>
          <details className="md:hidden">
            <summary aria-label="Menu" className="rounded-lg p-2 text-white hover:bg-white/5">
              <Icon name="menu" />
            </summary>
            <div className="card absolute inset-x-4 top-16 p-2 shadow-2xl">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="block rounded-lg px-4 py-3 text-white hover:bg-white/5">
                  {n.label}
                </a>
              ))}
              <a href={links.customerPortal} className="block rounded-lg px-4 py-3 text-mist hover:bg-white/5">
                Customer portal
              </a>
              <a href={links.payByCard} className="block rounded-lg px-4 py-3 text-mist hover:bg-white/5">
                Pay by card
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="grid-fade absolute inset-0" />
      <div className="container-x relative pb-20 pt-20 sm:pt-28">
        <p className="eyebrow">Ubiquiti UniFi Suite installer</p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
          Smart homes, networks and websites, set up right.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
          I design and install integrated systems for homes and small businesses: UniFi networks and cameras, network
          racks, home theater, business email and the websites that tie it together.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#book" className="btn-primary">
            Book a consultation <Icon name="arrow" className="size-4" />
          </a>
          <a href="#work" className="btn-ghost">
            See my work
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-3 items-end gap-4 border-t border-white/10 pt-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-mist sm:text-sm">{s.label}</dt>
              <dd className="text-2xl font-semibold text-white sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="mt-4 text-mist">{intro}</p>}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-white/5 py-24">
      <div className="container-x">
        <SectionHead eyebrow="Services" title="One person for the whole setup" intro="From the rack in the basement to the website your customers see." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="card p-6 transition hover:border-brand/50">
              <div className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand-400">
                <Icon name={s.icon} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="border-t border-white/5 bg-night-800/40 py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Recent work" title="Built and running today" />
          <a href={links.portfolio} className="btn-ghost">
            Full portfolio <Icon name="external" className="size-4" />
          </a>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} className="card overflow-hidden">
              <div
                className="relative grid h-52 place-items-center border-b border-line"
                style={{ background: `radial-gradient(80% 90% at 50% 100%, ${p.accent}40, transparent 70%), #0a1120` }}
              >
                {p.logo ? (
                  <Image src={p.logo} alt={`${p.name} logo`} width={120} height={120} className="rounded-2xl" />
                ) : (
                  <span className="text-center text-2xl font-semibold uppercase tracking-[0.25em]" style={{ color: p.accent }}>
                    Vanguard
                    <span className="mt-1 block text-xs tracking-[0.4em] text-white/70">Automotive Design</span>
                  </span>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">{p.place}</span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.blurb}</p>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2 text-white/85">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky" />
                      {i}
                    </li>
                  ))}
                </ul>
                <a href={p.url} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-white">
                  Visit {new URL(p.url).hostname} <Icon name="arrow" className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Media() {
  return (
    <section id="media" className="border-t border-white/5 py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHead
            eyebrow="Media"
            title="Sports photography and video"
            intro="Game days, team media days and events. Clients get their photos and videos in a private online gallery."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={links.gallery} className="btn-primary">
              Open the gallery <Icon name="external" className="size-4" />
            </a>
          </div>
        </div>
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3 text-white">
            <div className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand-400">
              <Icon name="camera" />
            </div>
            <h3 className="font-semibold">Recent events</h3>
          </div>
          <ul className="mt-6 divide-y divide-line">
            {recentEvents.map((e) => (
              <li key={e} className="py-3 text-sm text-white/85">
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="border-t border-white/5 bg-night-800/40 py-24">
      <div className="container-x">
        <SectionHead eyebrow="Reviews" title="What people say" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure key={r.name} className="card flex flex-col p-6 sm:p-8">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white">“{r.quote}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold text-white">{r.name}</span>
                <span className="text-mist"> · {r.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="border-t border-white/5 py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHead
            eyebrow="Get started"
            title="Book a time to talk"
            intro="Pick a slot that works for you. On weekdays, appointments usually start after 3:30 pm."
          />
          <div className="mt-8 space-y-3">
            <a href={`mailto:${site.email}`} className="card flex items-center gap-4 p-4 transition hover:border-brand/50">
              <Icon name="mail" className="size-5 text-brand-400" />
              <span>
                <span className="block text-sm font-semibold text-white">Email</span>
                <span className="text-sm text-mist">{site.email}</span>
              </span>
            </a>
            <a href={links.customerPortal} className="card flex items-center gap-4 p-4 transition hover:border-brand/50">
              <Icon name="dashboard" className="size-5 text-brand-400" />
              <span>
                <span className="block text-sm font-semibold text-white">Customer portal</span>
                <span className="text-sm text-mist">Invoices, receipts and subscriptions</span>
              </span>
            </a>
            <a href={links.payByCard} className="card flex items-center gap-4 p-4 transition hover:border-brand/50">
              <Icon name="card" className="size-5 text-brand-400" />
              <span>
                <span className="block text-sm font-semibold text-white">Pay by card</span>
                <span className="text-sm text-mist">Secure checkout through Stripe</span>
              </span>
            </a>
          </div>
        </div>
        <div className="card overflow-hidden bg-white p-0">
          <iframe
            src={links.booking}
            title="Book an appointment with Niko Webber"
            loading="lazy"
            className="h-[640px] w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-sm text-mist">
      <div className="container-x flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={links.portfolio} className="hover:text-white">Portfolio</a>
          <a href={links.gallery} className="hover:text-white">Gallery</a>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <a href={`mailto:${site.supportEmail}`} className="hover:text-white">Support</a>
        </div>
      </div>
    </footer>
  );
}
