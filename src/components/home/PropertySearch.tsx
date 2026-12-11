const types = [
  { v: 'buy', l: 'Buy' },
  { v: 'rent', l: 'Rent' },
  { v: 'lease', l: 'Lease' },
  { v: 'investment', l: 'Investment' },
];

// Mirrors seeded markets and categories in Supabase; will be loaded from the database in the property phase.
const countries = ['Nigeria', 'United Kingdom', 'United States', 'United Arab Emirates'];
const categories = [
  ['luxury-residential', 'Luxury Residential'], ['apartment', 'Apartment'], ['mansion', 'Mansion'], ['duplex', 'Duplex'],
  ['penthouse', 'Penthouse'], ['land', 'Land and Plots'], ['commercial', 'Commercial'], ['office', 'Office Space'],
  ['retail', 'Retail'], ['industrial', 'Industrial'], ['warehouse', 'Warehouse'], ['hospitality', 'Hotel and Hospitality'],
  ['mixed-use', 'Mixed-Use Development'],
];
const currencies = ['NGN', 'USD', 'GBP', 'AED', 'EUR'];

const cap = 'mb-0.5 block text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ink/45';
const icon = 'h-5 w-5 text-gold-deep';

function Card({ title, children, children2 }: { title: string; children: React.ReactNode; children2: React.ReactNode }) {
  return (
    <fieldset className='rounded-xl border border-ink/10 bg-white p-5 shadow-[0_1px_2px_rgba(11,11,11,0.04)]'>
      <legend className='sr-only'>{title}</legend>
      <div className='mb-4 flex items-center gap-3'>{children}<h3 className='text-sm font-medium text-ink'>{title}</h3></div>
      <div className='space-y-4'>{children2}</div>
    </fieldset>
  );
}

export default function PropertySearch() {
  return (
    <section className='bg-soft py-16 text-ink lg:py-24' aria-labelledby='search-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <div className='mx-auto max-w-lg text-center'>
          <p className='eyebrow-dark mb-3'>Property discovery</p>
          <h2 id='search-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-snug'>
            Find your <span className='font-script text-[1.45em] font-normal text-gold-deep'>perfect</span> property
          </h2>
          <p className='mt-3 text-sm text-ink/55'>Refine by location, type, budget and more.</p>
        </div>

        <form action='/properties' method='get' className='mt-10'>
          <div className='mb-8 flex flex-wrap justify-center gap-2'>
            {types.map((t, i) => (
              <div key={t.v}>
                <input className='peer sr-only' type='radio' name='type' id={`type-${t.v}`} value={t.v} defaultChecked={i === 0} />
                <label htmlFor={`type-${t.v}`} className='block cursor-pointer rounded-full border border-ink/15 px-5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ink/65 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-gold-deep'>{t.l}</label>
              </div>
            ))}
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            <Card title='Location' children2={<>
              <label className='block'><span className={cap}>Country</span><select name='country' className='field-light' defaultValue=''><option value=''>Any country</option>{countries.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className='block'><span className={cap}>State or region</span><input name='region' className='field-light' placeholder='Any region' /></label>
              <label className='block'><span className={cap}>City</span><input name='city' className='field-light' placeholder='Any city' /></label>
            </>}>
              <svg viewBox='0 0 24 24' className={icon} fill='none' stroke='currentColor' strokeWidth='1.5'><path d='M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z' /><circle cx='12' cy='9.5' r='2.5' /></svg>
            </Card>

            <Card title='Property type' children2={<>
              <label className='block'><span className={cap}>Category</span><select name='category' className='field-light' defaultValue=''><option value=''>All categories</option>{categories.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
              <label className='block'><span className={cap}>Neighbourhood</span><input name='neighbourhood' className='field-light' placeholder='Any neighbourhood' /></label>
              <label className='block'><span className={cap}>Size unit</span><select name='unit' className='field-light' defaultValue='sqm'><option value='sqm'>Square metres</option><option value='sqft'>Square feet</option><option value='acre'>Acres</option><option value='hectare'>Hectares</option></select></label>
            </>}>
              <svg viewBox='0 0 24 24' className={icon} fill='none' stroke='currentColor' strokeWidth='1.5'><path d='M4 11 12 4l8 7v9H4z' /><path d='M10 20v-5h4v5' /></svg>
            </Card>

            <Card title='Budget' children2={<>
              <label className='block'><span className={cap}>Currency</span><select name='currency' className='field-light' defaultValue=''><option value=''>Any currency</option>{currencies.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className='block'><span className={cap}>Minimum price</span><input name='min' type='number' min='0' inputMode='numeric' className='field-light' placeholder='No minimum' /></label>
              <label className='block'><span className={cap}>Maximum price</span><input name='max' type='number' min='0' inputMode='numeric' className='field-light' placeholder='No maximum' /></label>
            </>}>
              <svg viewBox='0 0 24 24' className={icon} fill='none' stroke='currentColor' strokeWidth='1.5'><circle cx='12' cy='12' r='8' /><path d='M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.6c0 2-5 1-5 3.2 0 1 1 1.7 2.5 1.7s2.5-.6 2.5-1.5' /></svg>
            </Card>

            <Card title='Details' children2={<>
              <label className='block'><span className={cap}>Bedrooms</span><select name='beds' className='field-light' defaultValue=''><option value=''>Any</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}</select></label>
              <label className='block'><span className={cap}>Bathrooms</span><select name='baths' className='field-light' defaultValue=''><option value=''>Any</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select></label>
            </>}>
              <svg viewBox='0 0 24 24' className={icon} fill='none' stroke='currentColor' strokeWidth='1.5'><path d='M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M6 10V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3' /></svg>
            </Card>
          </div>

          <div className='mt-8 text-center'>
            <button type='submit' className='btn-dark'>Search Properties</button>
          </div>
        </form>
      </div>
    </section>
  );
}
