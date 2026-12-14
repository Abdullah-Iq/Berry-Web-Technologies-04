export default function Featured() {
  return (
<section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
<div className="text-center"><span className="text-sm font-bold uppercase tracking-widest text-rose-600">Features</span><h2 className="mt-3 text-3xl font-black sm:text-4xl">Everything in one place</h2><p className="mx-auto mt-4 max-w-2xl text-slate-500">A component-rich layout designed to demonstrate modern UI development.</p></div>
<div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
<article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-xl bg-rose-100 text-xl">⚡</div><h3 className="mt-5 text-lg font-bold">Fast Experience</h3><p className="mt-2 text-sm leading-6 text-slate-500">Lightweight pages with a clean visual hierarchy.</p><a className="mt-5 inline-block text-sm font-bold text-rose-600" href="src/pages/about.html">Explore →</a></article>
<article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-xl bg-violet-100 text-xl">🎨</div><h3 className="mt-5 text-lg font-bold">Modern Design</h3><p className="mt-2 text-sm leading-6 text-slate-500">Consistent spacing, typography, cards and buttons.</p><a className="mt-5 inline-block text-sm font-bold text-rose-600" href="src/pages/about.html">Explore →</a></article>
<article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-xl">📱</div><h3 className="mt-5 text-lg font-bold">Responsive</h3><p className="mt-2 text-sm leading-6 text-slate-500">Layouts adapt smoothly to mobile, tablet and desktop.</p><a className="mt-5 inline-block text-sm font-bold text-rose-600" href="src/pages/about.html">Explore →</a></article>
</div>
</section>
  );
}
