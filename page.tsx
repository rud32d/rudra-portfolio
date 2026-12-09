"use client"

import AsteroidBeltPlanet from "@/components/ui/asteroid-belt-planet"

// ====== YAHAN APNI DETAILS BHARO ======
const ME = {
  name: "Rudra Rajak",
  email: "rudrarajak33274@gmail.com",
  whatsapp: "918109385799", // country code ke saath, + ke bina
  city: "Indore, India",
}

const WORK = [
  { name: "Dev Travels Vadodara", type: "Taxi booking website", year: "2026", result: "Real fleet photos, route pages and a form that sends the trip details straight to WhatsApp", url: "https://devtravelsvadodara.netlify.app/" },
  { name: "GoWash Indore", type: "Laundry and dry cleaning website", year: "2026", result: "Pick-up booking, festival offers and QR codes that open WhatsApp in one scan", url: "https://shrimodernlundry.netlify.app/" },
  { name: "NJ Designer House", type: "Custom embroidery shop", year: "2026", result: "Design catalog, custom order form with photo upload and a cart that sends the order on WhatsApp", url: "https://www.njdesignerhouse.in" },
]

const SERVICES = [
  { title: "Websites that sell", body: "Landing pages and business sites built around one goal: getting your visitor to contact or buy." },
  { title: "Online stores", body: "Shopify or custom. Fast product pages, simple checkout, easy for you to manage." },
  { title: "Redesigns", body: "Your site works but looks old? I keep what works and rebuild the rest." },
  { title: "Care plans", body: "Monthly updates, fixes and small changes so you never chase a developer again." },
]

const STEPS = [
  { title: "Call", body: "You tell me what you sell and who buys it. 30 minutes, free." },
  { title: "Quote", body: "A fixed price and date within 24 hours. No surprise bills." },
  { title: "Design", body: "You see the design before any code is written. Changes are included." },
  { title: "Launch", body: "I build, test on phones, and go live. You get a short video on how to edit it." },
]

export default function Page() {
  const wa = `https://wa.me/${ME.whatsapp}?text=${encodeURIComponent("Hi, I saw your portfolio and want a website.")}`

  return (
    <main className="bg-black text-[#f2f0ea] antialiased">
      {/* Hero: grab a rock and throw it at the headline */}
      <AsteroidBeltPlanet height="min(100svh, 900px)">
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-6 sm:p-10">
          <span className="pointer-events-auto font-mono text-sm">{ME.name}</span>
          <a href="#contact" className="pointer-events-auto rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Start a project
          </a>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 p-6 sm:p-10">
          <p data-shatter className="w-fit font-mono text-sm opacity-60">Web designer in {ME.city}</p>
          <h1 data-shatter className="mt-3 w-fit max-w-[14ch] font-mono text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl">
            Websites your customers remember.
          </h1>
          <p className="mt-4 text-sm opacity-50">Drag a rock and throw it at the text.</p>
        </div>
      </AsteroidBeltPlanet>

      {/* About */}
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pt-24 sm:grid-cols-[1fr_1.1fr] sm:px-10">
        <img
          src="/rudra.jpg"
          alt="Rudra Rajak sitting on a rooftop at sunset, lit from behind"
          className="w-full max-w-sm object-cover sm:max-w-none"
          loading="lazy"
        />
        <div>
          <h2 className="font-mono text-2xl font-light sm:text-3xl">Hi, I&apos;m {ME.name.split(" ")[0]}.</h2>
          <p className="mt-6 max-w-[46ch] leading-relaxed opacity-75">
            I design and build websites for local businesses in {ME.city.split(",")[0]}: taxi services, laundries, shops and studios.
            Your customers find you, see what you offer, and message you on WhatsApp, all from one page.
          </p>
          <p className="mt-4 max-w-[46ch] leading-relaxed opacity-75">
            I work directly with you, so you talk to the person who builds your site, not a team in between.
          </p>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-5xl px-6 py-24 sm:px-10">
        <h2 className="font-mono text-2xl font-light sm:text-3xl">Recent work</h2>
        <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {WORK.map((w) => (
            <li key={w.name}>
              <a href={w.url} className="grid gap-2 py-6 transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:grid-cols-[1.2fr_1.8fr_auto] sm:items-baseline sm:gap-8 sm:px-3">
                <span className="text-xl">{w.name}</span>
                <span className="opacity-70">{w.type}. {w.result}.</span>
                <span className="font-mono text-sm opacity-50">{w.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 pb-24 sm:px-10">
        <h2 className="font-mono text-2xl font-light sm:text-3xl">What I do for you</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title}>
              <dt className="text-xl">{s.title}</dt>
              <dd className="mt-2 max-w-[48ch] leading-relaxed opacity-65">{s.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Process: a real sequence, so numbered */}
      <section className="mx-auto max-w-5xl px-6 pb-24 sm:px-10">
        <h2 className="font-mono text-2xl font-light sm:text-3xl">How we work together</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-white/30 pt-4">
              <span className="font-mono text-sm opacity-50">Step {i + 1}</span>
              <p className="mt-2 text-xl">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed opacity-65">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 pb-16 pt-12 sm:px-10">
        <h2 className="max-w-[16ch] font-mono text-4xl font-light leading-[1.08] sm:text-6xl">Got a project? Tell me about it.</h2>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={wa} className="rounded-full bg-[#f2f0ea] px-6 py-3 text-black hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Message on WhatsApp
          </a>
          <a href={`mailto:${ME.email}`} className="rounded-full border border-white/30 px-6 py-3 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {ME.email}
          </a>
        </div>
        <p className="mt-16 text-sm opacity-40">© 2026 {ME.name}</p>
      </section>
    </main>
  )
}
