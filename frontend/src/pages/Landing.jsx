// src/pages/Landing.jsx
export default function Landing({ onLoginClick }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
        <div className="lp-nav-main max-w-6xl mx-auto px-4 sm:px-8 h-16">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="AMAC logo"
              className="h-8 w-auto"
            />
            <span className="lp-logo text-emerald-800 text-base sm:text-lg">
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
              className="lp-nav-login bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 shadow-md hover:shadow-lg transition-all duration-200"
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
          <div className="text-center mb-10">
            <h2 className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-emerald-700">
              AMAC Marketplace
            </h2>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mt-2">
              From farm to export, all in one workflow.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              AMAC connects farmers, buyers, processors and financiers in a single,
              transparent trade platform.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/images/trade4.jpg"
              alt="Agricultural trade and logistics"
              className="w-full h-60 sm:h-80 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/70 to-sky-900/70 flex items-center">
              <div className="px-6 sm:px-10 md:px-12 text-white max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  AMAC Marketplace: Streamlined Agricultural Trade
                </h2>
                <ul className="text-sm sm:text-base space-y-1 mb-3 text-emerald-50">
                  <li>• End-to-end trade lifecycle management</li>
                  <li>• Real-time logistics & financing integration</li>
                  <li>• Transparent auctions & negotiations</li>
                </ul>
                <p className="text-xs sm:text-sm text-emerald-100 mb-4">
                  AMAC unifies farmers, processors, cooperatives, financiers and
                  logistics providers in a single platform, from onboarding and
                  grading to warehouse receipts and export settlement.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onLoginClick}
                    className="px-5 py-2.5 rounded-full bg-white text-emerald-700 text-sm font-medium shadow-md hover:shadow-lg hover:bg-emerald-50 transition-all"
                  >
                    Get started
                  </button>
                  <a
                    href="#features"
                    className="px-4 py-2.5 rounded-full border border-emerald-200 text-sm text-emerald-50 hover:bg-emerald-800/70 transition-all"
                  >
                    Learn more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="lp-section bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold mb-2">Why AMAC</h2>
          <p className="lp-section-subtitle">
            Replace scattered calls and spreadsheets with a single trade workflow.
          </p>
          <div className="lp-features-grid mt-4">
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Structured auctions</h3>
              <p>Transparent auctions and negotiations with full traceability.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Integrated logistics</h3>
              <p>Connect warehouses, transporters and ports in one view.</p>
            </div>
            <div className="lp-feature-card hover:shadow-lg transition-shadow">
              <h3>Finance ready</h3>
              <p>Quality and docs built for financing partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS SECTION */}
      <section id="business" className="lp-section lp-business">
        <div className="lp-business-grid max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="lp-business-image rounded-2xl shadow-xl bg-center bg-cover"
            style={{ backgroundImage: "url('/images/trade4.jpg')" }}
          />
          <div className="lp-business-copy">
            <h2 className="text-2xl font-semibold mb-3">
              AMAC Marketplace: Streamlined Agricultural Trade
            </h2>
            <ul className="space-y-1 mb-3">
              <li>End-to-end trade lifecycle management</li>
              <li>Real-time logistics & financing integration</li>
              <li>Transparent auctions & negotiations</li>
            </ul>
            <p>
              AMAC unifies farmers, processors, cooperatives, financiers and
              logistics providers in a single platform, from onboarding and
              grading to warehouse receipts and export settlement.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="bg-slate-900 text-slate-100 py-3">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <span>Call us: +254 700 000000</span>
          <span>
            Contact us:{" "}
            <a
              href="mailto:info@amacmarketplace.co.ke"
              className="underline underline-offset-2 hover:text-emerald-300"
            >
              info@amacmarketplace.co.ke
            </a>
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="lp-footer">
        <div className="lp-footer-grid max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <h4>About AMAC</h4>
            <p>
              AMAC Marketplace streamlines sourcing, trading, financing and
              export of agricultural commodities in Kenya.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <ul>
              <li>Supplier onboarding</li>
              <li>Product listing</li>
              <li>Auctions & deals</li>
              <li>Logistics tracking</li>
              <li>Quality verification</li>
            </ul>
          </div>
          <div>
            <h4>Stay updated</h4>
            <p className="lp-section-subtitle">
              News and updates from AMAC Marketplace.
            </p>
            <form
              onSubmit={e => {
                e.preventDefault()
              }}
            >
              <input type="email" placeholder="Work email" />
              <button type="submit">→</button>
            </form>
          </div>
        </div>
        <div className="lp-footer-bottom">
          AMAC Marketplace 2025. All Rights Reserved.
        </div>
      </footer>
    </div>
  )
}
