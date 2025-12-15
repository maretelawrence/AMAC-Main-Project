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
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="flex flex-col leading-tight">
              <span className="text-emerald-800 text-base sm:text-lg font-bold">
                AMAC
              </span>
              <span className="text-[10px] text-emerald-600 uppercase tracking-wider">
                Africa Mega Agri Corp
              </span>
            </div>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-emerald-700 transition-colors">
              Home
            </a>
            <a href="#features" className="hover:text-emerald-700 transition-colors">
              About
            </a>
            <a href="#stakeholders" className="hover:text-emerald-700 transition-colors">
              Partners
            </a>
            <a href="#contact" className="hover:text-emerald-700 transition-colors">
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
                Agricultural Trade · Kenya & UAE
              </h2>
              <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                From farm gate to export, in one platform.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-md">
                AMAC Marketplace connects farmers, buyers, warehouses, cold-chain
                providers, regulators and financiers in a single, transparent
                workflow for Kenyan commodities, including perishable products like
                <span className="font-semibold text-emerald-700"> avocados</span>.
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
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect fill='%2310b981' width='800' height='600'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EAMAC Trade Platform%3C/text%3E%3C/svg%3E";
                  }}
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
            Built for both dry and perishable value chains: avocados, tea, coffee, maize and more.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <HoverCard
              src="/images/avocado.jpg"
              title="Avocado"
              subtitle="Fresh produce · Export to UAE"
              color="emerald"
            />
            <HoverCard
              src="/images/tea.jpg"
              title="Tea"
              subtitle="Export grades · Quality assurance"
              color="amber"
            />
            <HoverCard
              src="/images/coffee_1.jpg"
              title="Coffee"
              subtitle="Specialty lots · Traceability"
              color="yellow"
            />
            <HoverCard
              src="/images/maize.jpg"
              title="Maize"
              subtitle="Bulk contracts · Long-life storage"
              color="orange"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-12 bg-white/90 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">
              Why AMAC Marketplace
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Replace scattered calls, spreadsheets and emails with a single,
              structured trade workflow connecting Kenya to global buyers.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Structured auctions</h3>
              <p>Transparent auctions and negotiations with full traceability and bidding history.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3>Integrated logistics</h3>
              <p>Connect warehouses, transporters (DHL) and ports in one unified dashboard.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3>Perishable-ready</h3>
              <p>Cold-chain aware workflows for fresh produce like avocados with real-time tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STAKEHOLDERS SECTION */}
      <section id="stakeholders" className="py-12 bg-gradient-to-br from-emerald-50 to-sky-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">
              Trusted by Key Stakeholders
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">
              AMAC connects the entire agricultural value chain from farm to export
            </p>
          </div>

          {/* Fresh Produce Stakeholders */}
          <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-emerald-100">
            <h3 className="text-lg font-bold text-emerald-700 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Fresh Produce (Avocados)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StakeholderCard
                icon="🥑"
                title="Avocado Exporter"
                subtitle="Kenya → UAE"
                description="Premium quality avocado exports"
              />
              <StakeholderCard
                icon="🛒"
                title="Avocado Buyer"
                subtitle="UAE Market"
                description="Direct sourcing from Kenya"
              />
              <StakeholderCard
                icon="🏦"
                title="UBA Bank"
                subtitle="Trade Financing"
                description="Export credit facilities"
              />
              <StakeholderCard
                icon="📦"
                title="DHL Logistics"
                subtitle="Cold Chain"
                description="Temperature-controlled export"
              />
            </div>
          </div>

          {/* Long Life Products Stakeholders */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-amber-100">
            <h3 className="text-lg font-bold text-amber-700 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Long Life Products (Tea, Coffee, Maize)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StakeholderCard
                icon="👨‍🌾"
                title="FMO"
                subtitle="Farm Management"
                description="Farmer cooperatives & training"
              />
              <StakeholderCard
                icon="☕"
                title="Coffee Factory"
                subtitle="Kirinyaga"
                description="Processing & quality grading"
              />
              <StakeholderCard
                icon="🏭"
                title="KPCU"
                subtitle="Coffee Milling"
                description="Milling & packaging services"
              />
              <StakeholderCard
                icon="📊"
                title="ACE Global"
                subtitle="CMA Regulated"
                description="Commodity market trading"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS STRIP - Updated with actual stakeholders */}
      <section className="bg-emerald-600 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-wider mb-6 text-center font-semibold text-emerald-100">
            Working with Key Logistics & Regulatory Partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <PartnerCard
              icon="📦"
              name="DHL"
              role="Export Logistics"
              description="Cold-chain & air freight"
            />
            <PartnerCard
              icon="🏢"
              name="CMA"
              role="Collateral Management"
              description="Warehouse receipts & regulation"
            />
            <PartnerCard
              icon="🌱"
              name="KEPHIS"
              role="Phytosanitary"
              description="Plant health certificates"
            />
            <PartnerCard
              icon="✅"
              name="KEBS"
              role="Quality Standards"
              description="Product certification"
            />
            <PartnerCard
              icon="🛃"
              name="KRA Customs"
              role="Customs Clearance"
              description="Export documentation"
            />
          </div>
        </div>
      </section>

      {/* BUSINESS STORY */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div
            className="rounded-2xl shadow-xl bg-center bg-cover h-56 sm:h-72 md:h-80"
            style={{ backgroundImage: "url('/images/trage2.jpg')" }}
          />
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-slate-900">
              AMAC: Streamlined Agricultural Trade
            </h2>
            <ul className="space-y-2 mb-4 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                End-to-end trade lifecycle management
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Real-time logistics & financing integration (UBA Bank, Kenya RE)
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Transparent auctions & automated settlements
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Cold-chain tracking for perishable products
              </li>
            </ul>
            <p className="text-sm text-slate-600">
              AMAC unifies farmers, processors, cooperatives, financiers and
              logistics providers in a single platform, from onboarding and
              grading to warehouse receipts and international export settlement.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-10 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Get in touch with AMAC
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Talk to us about onboarding suppliers, integrating logistics or
              piloting AMAC within your organization.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-slate-700 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call: <span className="font-medium">+254 700 000000</span>
              </p>
              <p className="text-sm text-slate-700 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email:{" "}
                <a
                  href="mailto:info@amacmarketplace.co.ke"
                  className="underline underline-offset-2 text-emerald-700 hover:text-emerald-600 font-medium"
                >
                  info@amacmarketplace.co.ke
                </a>
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Request a callback
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! We will contact you soon.");
              }}
              className="space-y-3"
            >
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Work Email"
                required
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              />
              <input
                type="text"
                placeholder="Organization"
                required
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              />
              <textarea
                placeholder="Brief message (optional)"
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-sm font-semibold text-white hover:from-emerald-700 hover:to-emerald-800 shadow-md hover:shadow-lg transition-all"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-100 pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">AMAC Platform</h4>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>Agricultural Trade</li>
                <li>Export Management</li>
                <li>Logistics Integration</li>
                <li>Financial Services</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Commodities</h4>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>Fresh Produce (Avocados)</li>
                <li>Coffee & Tea</li>
                <li>Maize & Grains</li>
                <li>Specialty Crops</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>+254 700 000000</li>
                <li>info@amacmarketplace.co.ke</li>
                <li>Nairobi, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-slate-400">
              © 2025 AMAC - Africa Mega Agri Corp PLC. All Rights Reserved.
            </p>
            <p className="text-[11px] text-slate-500">
              Made for Kenyan agricultural trade and export.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Hover commodity card with color variants */
function HoverCard({ src, title, subtitle, color = "emerald" }) {
  const colorClasses = {
    emerald: "text-emerald-200",
    amber: "text-amber-200",
    yellow: "text-yellow-200",
    orange: "text-orange-200"
  };

  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-slate-900/90 hover:shadow-2xl transition-all duration-300">
      <img
        src={src}
        alt={title}
        className="w-full h-40 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => {
          e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%2310b981' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='white'%3E${title}%3C/text%3E%3C/svg%3E`;
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <p className={`text-sm font-bold ${colorClasses[color]} uppercase tracking-wide`}>
          {title}
        </p>
        <p className="text-xs text-slate-200 mt-1">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* Stakeholder Card */
function StakeholderCard({ icon, title, subtitle, description }) {
  return (
    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 hover:shadow-md hover:border-emerald-300 transition-all">
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="text-sm font-bold text-slate-900">{title}</h4>
      <p className="text-xs text-emerald-700 font-medium mb-1">{subtitle}</p>
      <p className="text-xs text-slate-600">{description}</p>
    </div>
  );
}

/* Modern Partner Card */
function PartnerCard({ icon, name, role, description }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-all">
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="text-sm font-bold text-white mb-1">{name}</h4>
      <p className="text-xs text-emerald-200 font-medium mb-1">{role}</p>
      <p className="text-xs text-white/80">{description}</p>
    </div>
  );
}
