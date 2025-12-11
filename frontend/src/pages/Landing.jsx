// src/pages/Landing.jsx
export default function Landing({ onLoginClick }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="AMAC logo"
              className="h-8 w-auto"
            />
            <span className="text-emerald-800 text-base sm:text-lg font-semibold">
              AMAC Marketplace
            </span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-emerald-700">
              Home
            </a>
            <a href="#features" className="hover:text-emerald-700">
              About
            </a>
            <a href="#contact" className="hover:text-emerald-700">
              Contact
            </a>
            <button
              type="button"
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 text-white text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200"
              onClick={onLoginClick}
            >
              Login
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <h2 className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-emerald-700">
                Agricultural Trade · Kenya
              </h2>
              <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                From farm gate to export, in one platform.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-md">
                AMAC Marketplace connects farmers, buyers, warehouses, cold-chain
                providers, regulators and financiers in a single, transparent
                workflow for Kenyan commodities, including perishable products.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onLoginClick}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white text-sm font-medium shadow-md hover:shadow-lg hover:from-emerald-700 hover:to-sky-700 transition-all"
                >
                  Sign in to console
                </button>
                <a
                  href="#features"
                  className="px-4 py-2.5 rounded-full border border-emerald-200 text-sm text-emerald-700 bg-white/80 hover:bg-white transition-all"
                >
                  Learn how it works
                </a>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Built for cooperatives, exporters, processors and institutional buyers.
              </p>
            </div>

            {/* Right: hero image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/trade4.jpg"
                  alt="Agricultural trade and logistics"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 hidden sm:flex items-center justify-between px-4 py-2 rounded-xl bg-white/90 shadow-md text-[11px] text-slate-700">
                <span>Live auctions · Warehouse visibility · Export readiness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COMMODITIES */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-semibold text-slate-800 mb-3">
            Featured Kenyan commodities
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-4">
            Built for both dry and perishable value chains: tea, coffee, maize and more.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <HoverCard
              src="/images/tea.jpg"
              title="Tea"
              subtitle="Export grades · Perishable-ready workflows"
            />
            <HoverCard
              src="/images/coffee_1.jpg"
              title="Coffee"
              subtitle="Specialty lots · Quality & traceability"
            />
            <HoverCard
              src="/images/maize.jpg"
              title="Maize"
              subtitle="Bulk contracts · Warehouse receipts"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-12 bg-white/90 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">
              Why AMAC
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Replace scattered calls, spreadsheets and emails with a single,
              structured trade workflow.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Structured auctions</h3>
              <p>Transparent auctions and negotiations with full traceability.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Integrated logistics</h3>
              <p>Connect warehouses, transporters and ports in one view.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Perishable-ready</h3>
              <p>Cold-chain aware workflows for fresh, temperature-sensitive products.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS STORY */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div
            className="rounded-2xl shadow-xl bg-center bg-cover h-56 sm:h-72 md:h-80"
            style={{ backgroundImage: "url('/images/trage2.jpg')" }}
          />
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-slate-900">
              AMAC Marketplace: Streamlined Agricultural Trade
            </h2>
            <ul className="space-y-1 mb-3 text-sm text-slate-700">
              <li>End-to-end trade lifecycle management.</li>
              <li>Real-time logistics & financing integration.</li>
              <li>Transparent auctions & negotiations.</li>
            </ul>
            <p className="text-sm text-slate-600">
              AMAC unifies farmers, processors, cooperatives, financiers and
              logistics providers in a single platform, from onboarding and
              grading to warehouse receipts and export settlement.
            </p>
          </div>
        </div>
      </section>

      {/* PARTNERS STRIP */}
      <section className="bg-emerald-50 border-y border-emerald-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] sm:text-xs text-emerald-800 uppercase tracking-wide mb-4 text-center">
            Working with key logistics & regulatory partners
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <PartnerPill name="DHL" tag="Export logistics" />
            <PartnerPill name="CMA" tag="Warehouse & collateral" />
            <PartnerPill name="KEPHIS" tag="Phytosanitary" />
            <PartnerPill name="KEBS" tag="Quality standards" />
            <PartnerPill name="KRA Customs" tag="Customs & clearance" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Get in touch with AMAC
            </h2>
            <p className="text-sm text-slate-600">
              Talk to us about onboarding suppliers, integrating logistics or
              piloting AMAC within your organization.
            </p>
            <p className="mt-4 text-sm text-slate-700">
              Call: <span className="font-medium">+254 700 000000</span>
            </p>
            <p className="text-sm text-slate-700">
              Email:{" "}
              <a
                href="mailto:info@amacmarketplace.co.ke"
                className="underline underline-offset-2 text-emerald-700 hover:text-emerald-600"
              >
                info@amacmarketplace.co.ke
              </a>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">
              Request a callback
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="space-y-3"
            >
              <input
                type="text"
                placeholder="Name"
                className="w-full px-3 py-2 rounded-lg text-xs bg-slate-50 border border-slate-200"
              />
              <input
                type="email"
                placeholder="Work email"
                className="w-full px-3 py-2 rounded-lg text-xs bg-slate-50 border border-slate-200"
              />
              <input
                type="text"
                placeholder="Organization"
                className="w-full px-3 py-2 rounded-lg text-xs bg-slate-50 border border-slate-200"
              />
              <button
                type="submit"
                className="w-full px-3 py-2 rounded-lg bg-emerald-600 text-xs font-medium text-white hover:bg-emerald-500"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-100 pt-6 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-slate-400">
            AMAC Marketplace 2025. All Rights Reserved.
          </p>
          <p className="text-[11px] text-slate-500">
            Made for Kenyan agricultural trade and export.
          </p>
        </div>
      </footer>
    </div>
  );
}

/* Hover commodity card */
function HoverCard({ src, title, subtitle }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-md bg-slate-900/90">
      <img
        src={src}
        alt={title}
        className="w-full h-40 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-xs font-semibold text-emerald-200 uppercase tracking-wide">
          {title}
        </p>
        <p className="text-[11px] sm:text-xs text-slate-100 mt-1">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* Partner pill on light green bar */
function PartnerPill({ name, tag }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white shadow-sm border border-emerald-100">
      <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[11px] font-semibold">
        {name[0]}
      </div>
      <div className="leading-tight">
        <p className="text-[11px] font-medium text-emerald-900">{name}</p>
        <p className="text-[10px] text-emerald-600/90">{tag}</p>
      </div>
    </div>
  );
}
