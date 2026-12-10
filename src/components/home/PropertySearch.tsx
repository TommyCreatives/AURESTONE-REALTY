const types = [
  { v: 'buy', l: 'Buy' },
  { v: 'rent', l: 'Rent' },
  { v: 'lease', l: 'Lease' },
  { v: 'investment', l: 'Investment' },
];

// Mirrors seeded markets and categories in Supabase. Will be loaded from the database in the property phase.
const countries = ['Nigeria', 'United Kingdom', 'United States', 'United Arab Emirates'];
const categories = [
  ['luxury-residential', 'Luxury Residential'], ['apartment', 'Apartment'], ['mansion', 'Mansion'], ['duplex', 'Duplex'],
  ['penthouse', 'Penthouse'], ['land', 'Land and Plots'], ['commercial', 'Commercial'], ['office', 'Office Space'],
  ['retail', 'Retail'], ['industrial', 'Industrial'], ['warehouse', 'Warehouse'], ['hospitality', 'Hotel and Hospitality'],
  ['mixed-use', 'Mixed-Use Development'],
];
const currencies = ['NGN', 'USD', 'GBP', 'AED', 'EUR'];

export default function PropertySearch() {
  return (
    <section className="relative z-10 bg-charcoal" aria-labelledby="search-title">
      <div className="mx-auto max-w-[1500px] px-6 py-16 lg:px-12">
        <h2 id="search-title" className="eyebrow mb-8">Property Discovery</h2>
        <form action="/properties" method="get" className="space-y-10">
          <div className="flex flex-wrap gap-3">
            {types.map((t, i) => (
              <div key={t.v}>
                <input className="peer sr-only" type="radio" name="type" id={`type-${t.v}`} value={t.v} defaultChecked={i === 0} />
                <label htmlFor={`type-${t.v}`} className="cursor-pointer border border-ivory/25 px-7 py-3 font-label text-[0.68rem] uppercase tracking-label text-ivory/80 transition-colors peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-gold">{t.l}</label>
              </div>
            ))}
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block"><span className="eyebrow">Country</span>
              <select name="country" className="field" defaultValue=""><option value="">Any country</option>{countries.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="block"><span className="eyebrow">State or region</span><input name="region" className="field" placeholder="Any region" /></label>
            <label className="block"><span className="eyebrow">City</span><input name="city" className="field" placeholder="Any city" /></label>
            <label className="block"><span className="eyebrow">Neighbourhood</span><input name="neighbourhood" className="field" placeholder="Any neighbourhood" /></label>
            <label className="block"><span className="eyebrow">Category</span>
              <select name="category" className="field" defaultValue=""><option value="">All categories</option>{categories.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
            <label className="block"><span className="eyebrow">Currency</span>
              <select name="currency" className="field" defaultValue=""><option value="">Any currency</option>{currencies.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="block"><span className="eyebrow">Minimum price</span><input name="min" type="number" min="0" inputMode="numeric" className="field" placeholder="No minimum" /></label>
            <label className="block"><span className="eyebrow">Maximum price</span><input name="max" type="number" min="0" inputMode="numeric" className="field" placeholder="No maximum" /></label>
            <label className="block"><span className="eyebrow">Bedrooms</span>
              <select name="beds" className="field" defaultValue=""><option value="">Any</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}</select></label>
            <label className="block"><span className="eyebrow">Bathrooms</span>
              <select name="baths" className="field" defaultValue=""><option value="">Any</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select></label>
          </div>

          <button type="submit" className="btn-gold">Search Properties</button>
        </form>
      </div>
    </section>
  );
}
