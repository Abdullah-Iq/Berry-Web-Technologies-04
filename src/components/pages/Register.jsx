import { useEffect, useRef } from "react";
import { initializePageFeatures } from "../../utils/pageFeatures";

export default function Register() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = "Sign Up | Berry";
    return initializePageFeatures(rootRef.current, "signup");
  }, []);

  return (
    <main ref={rootRef}>

<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
<div className="grid gap-10 lg:grid-cols-5">
<aside className="lg:col-span-2 lg:pt-10">
<span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-black tracking-wide text-rose-700">JOIN BERRY</span>
<h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">Create an account that works for you.</h1>
<p className="mt-5 text-lg leading-8 text-slate-500">Set up your Berry profile and explore a clean, modern digital experience.</p>
<div className="mt-8 space-y-4">
<article><div className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-100">✓</span><div><b>Simple setup</b><p className="mt-1 text-sm text-slate-500">Only essential information is required.</p></div></div></article>
<article><div className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100">🔒</span><div><b>Privacy focused</b><p className="mt-1 text-sm text-slate-500">Clear account controls and familiar forms.</p></div></div></article>
<article><div className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-100">⚡</span><div><b>Ready in minutes</b><p className="mt-1 text-sm text-slate-500">Complete the form and you're ready to go.</p></div></div></article>
</div>
</aside>
<section className="lg:col-span-3">
<div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
<div className="flex items-start justify-between gap-5"><div><p className="text-lg font-black">Create your account</p><p className="mt-1 text-sm text-slate-500">Complete the details below.</p></div><span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">Step 1 / 1</span></div>
<div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-full rounded-full bg-gradient-to-r from-rose-500 to-violet-500"></div></div>
<form className="mt-8 space-y-5" data-demo-form={""} data-success={"\u2713 Demo account created successfully. The front-end validation has passed."} id="signup-form" noValidate>
<div className="grid gap-5 sm:grid-cols-2">
<div><label className="text-sm font-bold" htmlFor="first-name">First name *</label><input autoComplete="given-name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="first-name" placeholder="Muhammad" required type="text" /></div>
<div><label className="text-sm font-bold" htmlFor="last-name">Last name *</label><input autoComplete="family-name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="last-name" placeholder="Ali" required type="text" /></div>
</div>
<div><label className="text-sm font-bold" htmlFor="signup-email">Email address *</label><input autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="signup-email" placeholder="you@example.com" required type="email" /></div>
<div>
<label className="text-sm font-bold" htmlFor="password">Password *</label>
<div className="relative mt-2"><input autoComplete="new-password" className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-16 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="password" minLength="8" placeholder="Minimum 8 characters" required type="password" /><button className="absolute right-3 top-2.5 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100" data-password-toggle={"password"} type="button">Show</button></div>
<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-0 rounded-full transition-all" id="password-strength"></div></div><p className="mt-1 text-xs text-slate-400" id="password-strength-text">Enter a password</p>
</div>
<div>
<label className="text-sm font-bold" htmlFor="confirm-password">Confirm password *</label>
<div className="relative mt-2"><input autoComplete="new-password" className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-16 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="confirm-password" minLength="8" placeholder="Repeat your password" required type="password" /><button className="absolute right-3 top-2.5 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100" data-password-toggle={"confirm-password"} type="button">Show</button></div><p className="mt-1 text-xs font-semibold text-rose-600" id="password-error"></p>
</div>
<div><label className="text-sm font-bold" htmlFor="account-type">Account type</label><select className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3" id="account-type"><option>Personal</option><option>Student</option><option>Business</option></select></div>
<div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-bold">What will you use Berry for?</p><div className="mt-3 flex flex-wrap gap-2"><label className="cursor-pointer rounded-full border bg-white px-4 py-2 text-xs font-semibold"><input checked className="mr-1 accent-rose-600" name="use" type="radio" /> Personal</label><label className="cursor-pointer rounded-full border bg-white px-4 py-2 text-xs font-semibold"><input className="mr-1 accent-rose-600" name="use" type="radio" /> Study</label><label className="cursor-pointer rounded-full border bg-white px-4 py-2 text-xs font-semibold"><input className="mr-1 accent-rose-600" name="use" type="radio" /> Work</label></div></div>
<label className="flex items-start gap-3 text-sm text-slate-500"><input className="mt-1 h-4 w-4 accent-rose-600" required type="checkbox" /> I agree to the Terms of Service and Privacy Policy.</label>
<button className="w-full rounded-xl bg-rose-600 py-3.5 font-bold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700" type="submit">Create My Account →</button>
<div aria-live="polite" data-form-status={""}></div>
</form>
<div className="mt-7 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200"></span>ALREADY A MEMBER?<span className="h-px flex-1 bg-slate-200"></span></div>
<p className="mt-4 text-center text-sm text-slate-500"><a className="font-bold text-rose-600" href="/signin">Sign in to your existing account</a></p>
</div>
</section>
</div>
</div>

    </main>
  );
}
