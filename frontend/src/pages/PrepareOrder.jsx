// src/pages/PrepareOrder.jsx
export default function PrepareOrder({ onBack }) {
  // later we’ll pass real product data via props or params
  const mock = {
    name: "Kenyan AA Coffee",
    supplier: "AMAC Trading House",
    unitPrice: 3200,
    unit: "60kg bag",
    minQty: 10,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Prepare order
            </h1>
            <p className="text-sm text-slate-500">
              Review quantities and pricing before sending to seller.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            ← Back to buyer products
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 space-y-5">
          {/* Product summary */}
          <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">
                Commodity
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {mock.name}
              </p>
              <p className="text-xs text-slate-500">{mock.supplier}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 mb-1">Unit price</p>
              <p className="text-sm font-semibold text-slate-900">
                KES {mock.unitPrice.toLocaleString()} / {mock.unit}
              </p>
              <p className="text-[11px] text-slate-500">
                Minimum order: {mock.minQty} {mock.unit}
              </p>
            </div>
          </section>

          {/* Order form */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Quantity ({mock.unit})
              </label>
              <input
                type="number"
                min={mock.minQty}
                defaultValue={mock.minQty}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Delivery location
              </label>
              <input
                type="text"
                placeholder="e.g. Nairobi, Industrial Area"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Preferred delivery date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </section>

          {/* Notes */}
          <section>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Additional notes to seller
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Packaging preferences, inspection, payment terms…"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </section>

          {/* Totals + actions */}
          <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Estimated total</p>
              <p className="text-lg font-semibold text-slate-900">
                KES {(mock.unitPrice * mock.minQty).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500">
                Final pricing may adjust based on confirmed quantity and terms.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onBack}
                className="px-3 py-2 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-2 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm"
              >
                Send order request
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
