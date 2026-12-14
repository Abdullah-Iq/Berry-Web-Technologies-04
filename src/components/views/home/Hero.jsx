export default function Hero() {
  return (
<section className="hero-grid overflow-hidden">
<header><div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
<div>
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700">● Fresh digital experience</span>
<h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">Build something <span className="gradient-text">beautiful.</span></h1>
<p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Berry is a modern responsive website concept showing clean layouts, accessible components, and a consistent visual system.</p>
<div className="mt-8 flex flex-col gap-3 sm:flex-row">
<a className="rounded-xl bg-rose-600 px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-rose-200 hover:bg-rose-700" href="src/pages/signup.html">Create Account</a>
<a className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-center font-bold hover:bg-slate-100" href="src/pages/about.html">Learn More →</a>
</div>
<div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500"><span>✓ Responsive</span><span>✓ Tailwind CSS</span><span>✓ Accessible UI</span></div>
</div>
<div className="relative">
<div className="glass rounded-3xl border border-white p-5 shadow-2xl">
<figure><div className="rounded-2xl bg-slate-900 p-6 text-white">
<div className="flex items-center justify-between"><span className="text-sm font-bold">Weekly Overview</span><span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs text-emerald-300">+24.8%</span></div>
<div className="mt-10 flex h-44 items-end gap-3">
<div className="w-full rounded-t-lg bg-rose-300" style={{"height": "45%"}}></div><div className="w-full rounded-t-lg bg-rose-400" style={{"height": "65%"}}></div><div className="w-full rounded-t-lg bg-rose-500" style={{"height": "52%"}}></div><div className="w-full rounded-t-lg bg-fuchsia-500" style={{"height": "80%"}}></div><div className="w-full rounded-t-lg bg-violet-500" style={{"height": "95%"}}></div>
</div>
<div className="mt-5 flex justify-between text-xs text-slate-400"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
</div><figcaption>Weekly performance overview</figcaption></figure>
</div>
<aside><div className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-4 shadow-xl"><p className="text-xs text-slate-500">Active users</p><p className="text-2xl font-black">12.8K</p></div></aside>
</div>
</div></header>
</section>
  );
}
