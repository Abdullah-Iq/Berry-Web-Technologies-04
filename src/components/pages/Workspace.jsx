import { useEffect, useRef } from "react";
import { initializePageFeatures } from "../../utils/pageFeatures";

export default function Workspace() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = "Workspace | Berry";
    return initializePageFeatures(rootRef.current, "workspace");
  }, []);

  return (
    <main ref={rootRef}>

<section className="bg-slate-900 py-14 text-white sm:py-20">
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<span className="text-sm font-bold uppercase tracking-widest text-rose-400">Berry Workspace · Assignment 03</span>
<h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Manage your records. Explore live data.</h1>
<p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">A JavaScript-powered workspace with Create, Read, Update and Delete operations, browser Local Storage, live search and public API data.</p>
<div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
<span className="rounded-full bg-white/10 px-4 py-2">✓ JavaScript CRUD</span>
<span className="rounded-full bg-white/10 px-4 py-2">✓ Local Storage</span>
<span className="rounded-full bg-white/10 px-4 py-2">✓ Axios GET API</span>
</div>
</div>
</section>
<section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
<div className="mb-8 grid gap-4 sm:grid-cols-3">
<article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm font-semibold text-slate-500">Total records</p><p id="total-count" className="mt-2 text-3xl font-black text-slate-900">0</p><p className="mt-1 text-xs text-slate-400">Saved in this browser</p></article>
<article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm font-semibold text-slate-500">Categories used</p><p id="category-count" className="mt-2 text-3xl font-black text-violet-600">0</p><p className="mt-1 text-xs text-slate-400">Unique record categories</p></article>
<article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm font-semibold text-slate-500">Storage status</p><p id="storage-status" className="mt-2 text-xl font-black text-emerald-600">Ready</p><p className="mt-1 text-xs text-slate-400">Persists after refresh</p></article>
</div>
<div className="grid items-start gap-8 lg:grid-cols-5">
<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-7" aria-labelledby="record-form-title">
<div className="mb-6">
<span className="text-xs font-bold uppercase tracking-widest text-rose-600">Create / Update</span>
<h2 id="record-form-title" className="mt-2 text-2xl font-black">Add a record</h2>
<p className="mt-2 text-sm text-slate-500">Add a title, category and details. You can edit the record later.</p>
</div>
<form id="record-form" className="space-y-4">
<input type="hidden" id="record-id" name="recordId" />
<div><label htmlFor="record-title" className="text-sm font-bold">Record title *</label><input id="record-title" name="title" required maxLength="70" placeholder="e.g. Complete assignment" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" /></div>
<div><label htmlFor="record-category" className="text-sm font-bold">Category *</label><select id="record-category" name="category" required className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-rose-500"><option value="Study">Study</option><option value="Personal">Personal</option><option value="Work">Work</option><option value="Other">Other</option></select></div>
<div><label htmlFor="record-priority" className="text-sm font-bold">Priority</label><select id="record-priority" name="priority" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-rose-500"><option>Normal</option><option>High</option><option>Low</option></select></div>
<div><label htmlFor="record-description" className="text-sm font-bold">Description</label><textarea id="record-description" name="description" rows="4" maxLength="300" placeholder="Add a few details..." className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500"></textarea></div>
<div className="flex flex-wrap gap-3">
<button id="save-record" type="submit" className="flex-1 rounded-xl bg-rose-600 px-5 py-3 font-bold text-white hover:bg-rose-700">＋ Save record</button>
<button id="cancel-edit" type="button" className="hidden rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
</div>
<p id="record-form-status" className="text-sm" role="status" aria-live="polite"></p>
</form>
<div className="mt-6 rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-500"><strong className="text-slate-700">Local Storage:</strong> Your records are saved in this browser on this device. They remain after a page refresh, but are not synced to other devices.</div>
</section>
<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3 sm:p-7" aria-labelledby="records-title">
<div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
<div><span className="text-xs font-bold uppercase tracking-widest text-violet-600">Read / Search / Filter</span><h2 id="records-title" className="mt-2 text-2xl font-black">Your records</h2><p className="mt-2 text-sm text-slate-500">Search by title, category or description.</p></div>
<span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">Live results</span>
</div>
<div className="mt-6 grid gap-3 sm:grid-cols-2">
<div><label className="sr-only" htmlFor="record-search">Search records</label><input id="record-search" type="search" placeholder="Search records..." className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500" /></div>
<div><label className="sr-only" htmlFor="record-filter">Filter by category</label><select id="record-filter" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-rose-500"><option value="All">All categories</option><option>Study</option><option>Personal</option><option>Work</option><option>Other</option></select></div>
</div>
<div className="mt-4 flex items-center justify-between gap-3"><p id="result-count" className="text-xs font-semibold text-slate-500">0 records shown</p><button id="clear-search" type="button" className="text-xs font-bold text-rose-600 hover:underline">Clear search</button></div>
<div id="records-list" className="mt-5 space-y-3" aria-live="polite">
<div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No records yet. Add your first record using the form.</div>
</div>
</section>
</div>
</section>
<section className="border-y border-slate-200 bg-white py-14 sm:py-16">
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
<div><span className="text-xs font-bold uppercase tracking-widest text-violet-600">Axios · Public API</span><h2 className="mt-2 text-3xl font-black">Explore products from a live API</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Product data is retrieved with an Axios GET request from DummyJSON and rendered dynamically below.</p></div>
<button id="reload-api" type="button" className="w-fit rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-rose-600">↻ Reload API data</button>
</div>
<div id="api-status" className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600" role="status" aria-live="polite">Loading product data...</div>
<div id="api-products" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"></div>
<p className="mt-6 text-xs text-slate-400">Source: <a className="font-semibold text-rose-600 underline" href="https://dummyjson.com/docs/products" target="_blank" rel="noopener noreferrer">DummyJSON Products API documentation</a>. Endpoint: https://dummyjson.com/products?limit=8</p>
</div>
</section>

    </main>
  );
}
