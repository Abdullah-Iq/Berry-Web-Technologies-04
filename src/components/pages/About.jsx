import { useEffect, useRef } from "react";
import { initializePageFeatures } from "../../utils/pageFeatures";

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = "About | Berry";
    return initializePageFeatures(rootRef.current, "about");
  }, []);

  return (
    <main ref={rootRef}>

<section className="bg-slate-900 py-20 text-white"><header><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><span className="text-sm font-bold uppercase tracking-widest text-rose-400">About Berry</span><h1 className="mt-4 max-w-3xl text-5xl font-black">Simple ideas. Thoughtful interfaces.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Berry is a sample digital product website created to demonstrate structured HTML5 pages and modern Tailwind CSS components.</p></div></header></section>
<section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-8 lg:grid-cols-2">
<article className="rounded-3xl border bg-white p-8 shadow-sm"><span className="text-3xl">🎯</span><h2 className="mt-4 text-2xl font-black">Our purpose</h2><p className="mt-3 leading-7 text-slate-600">The project focuses on reusable visual patterns, clear navigation, responsive layouts and meaningful content.</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-slate-50 p-4"><b>01</b><p className="mt-1 text-sm text-slate-500">Clear structure</p></div><div className="rounded-xl bg-slate-50 p-4"><b>02</b><p className="mt-1 text-sm text-slate-500">Consistent design</p></div></div></article>
<aside><div className="grid gap-6 sm:grid-cols-2"><div className="rounded-2xl bg-rose-50 p-6"><p className="text-4xl font-black text-rose-600">5</p><p className="mt-2 font-bold">Pages</p><p className="mt-1 text-sm text-slate-500">Home to account creation.</p></div><div className="rounded-2xl bg-violet-50 p-6"><p className="text-4xl font-black text-violet-600">10+</p><p className="mt-2 font-bold">Components</p><p className="mt-1 text-sm text-slate-500">Per page target.</p></div><div className="rounded-2xl bg-emerald-50 p-6"><p className="text-4xl font-black text-emerald-600">3</p><p className="mt-2 font-bold">Breakpoints</p><p className="mt-1 text-sm text-slate-500">Mobile, tablet, desktop.</p></div><div className="rounded-2xl bg-amber-50 p-6"><p className="text-4xl font-black text-amber-600">1</p><p className="mt-2 font-bold">Identity</p><p className="mt-1 text-sm text-slate-500">Shared navbar and footer.</p></div></div></aside>
</div></section>
<section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"><div className="mb-8"><h2 className="text-3xl font-black">What we value</h2><p className="mt-2 text-slate-500">Principles reflected throughout the interface.</p></div><div className="grid gap-5 md:grid-cols-3"><article><div className="rounded-2xl border bg-white p-6"><h3 className="font-bold">Clarity</h3><p className="mt-2 text-sm leading-6 text-slate-500">Content and actions remain easy to scan.</p></div></article><article><div className="rounded-2xl border bg-white p-6"><h3 className="font-bold">Consistency</h3><p className="mt-2 text-sm leading-6 text-slate-500">Reusable colors, spacing and components create a unified identity.</p></div></article><article><div className="rounded-2xl border bg-white p-6"><h3 className="font-bold">Adaptability</h3><p className="mt-2 text-sm leading-6 text-slate-500">Responsive utility classes keep the experience usable across screen sizes.</p></div></article></div></section>

    </main>
  );
}
