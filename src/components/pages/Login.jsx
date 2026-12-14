import { useEffect, useRef } from "react";
import { initializePageFeatures } from "../../utils/pageFeatures";

export default function Login() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = "Sign In | Berry";
    return initializePageFeatures(rootRef.current, "signin");
  }, []);

  return (
    <main ref={rootRef}>

<div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-600/20 blur-3xl"></div>
<div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"></div>
<div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
<aside className="hidden text-white lg:block">
<span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-rose-300">WELCOME BACK</span>
<h1 className="mt-6 text-5xl font-black leading-tight">Good to see you<br /><span className="text-rose-400">again.</span></h1>
<p className="mt-5 max-w-lg text-lg leading-8 text-slate-400">Sign in to continue your Berry journey and keep your experience connected in one place.</p>
<div className="mt-10 grid grid-cols-2 gap-4">
<article><div className="rounded-2xl border border-white/10 bg-white/5 p-5"><p className="text-2xl">⚡</p><p className="mt-3 font-bold">Quick access</p><p className="mt-1 text-xs text-slate-500">Get back to your workspace faster.</p></div></article>
<article><div className="rounded-2xl border border-white/10 bg-white/5 p-5"><p className="text-2xl">🔒</p><p className="mt-3 font-bold">Protected flow</p><p className="mt-1 text-xs text-slate-500">Clear and familiar account controls.</p></div></article>
</div>
<div className="mt-6 flex gap-5 text-sm text-slate-400"><span>✓ Responsive</span><span>✓ Accessible</span><span>✓ Simple</span></div>
</aside>
<section>
<div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9">
<div className="mb-7 text-center lg:hidden"><div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-rose-600 font-black text-white">B</div><h1 className="mt-4 text-2xl font-black">Welcome back</h1><p className="mt-1 text-sm text-slate-500">Sign in to continue</p></div>
<div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
<a className="rounded-lg bg-white py-2.5 text-center text-sm font-bold shadow-sm" href="/signin">Sign In</a>
<a className="py-2.5 text-center text-sm font-bold text-slate-500 hover:text-slate-900" href="/signup">Sign Up</a>
</div>
<form className="space-y-5" data-demo-form={""} data-success={"\u2713 Demo sign-in successful. This assignment uses a front-end authentication demonstration."} noValidate>
<div>
<label className="text-sm font-bold" htmlFor="email">Email address *</label>
<div className="relative mt-2"><span className="absolute left-4 top-3.5 text-slate-400">✉</span><input autoComplete="email" className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="email" name="email" placeholder="you@example.com" required type="email" /></div>
</div>
<div>
<div className="flex justify-between"><label className="text-sm font-bold" htmlFor="password">Password *</label><a className="text-xs font-bold text-rose-600" href="#" data-demo-alert="alert('Password reset would be connected to the backend in a production system.')">Forgot password?</a></div>
<div className="relative mt-2"><span className="absolute left-4 top-3.5 text-slate-400">🔒</span><input autoComplete="current-password" className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-16 outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-50" id="password" minLength="6" name="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" required type="password" /><button className="absolute right-3 top-2.5 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100" data-password-toggle={"password"} type="button">Show</button></div>
</div>
<label className="flex items-center gap-3 text-sm text-slate-500"><input className="h-4 w-4 accent-rose-600" type="checkbox" /> Keep me signed in</label>
<button className="w-full rounded-xl bg-rose-600 py-3.5 font-bold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700" type="submit">Sign In →</button>
<div aria-live="polite" data-form-status={""}></div>
</form>
<div className="my-7 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200"></span>OR<span className="h-px flex-1 bg-slate-200"></span></div>
<button className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 py-3 font-bold transition hover:bg-slate-50" data-demo-alert="alert('Google authentication would be connected to the backend in a production system.')" type="button"><span className="font-black">G</span> Continue with Google</button>
<p className="mt-7 text-center text-sm text-slate-500">New to Berry? <a className="font-bold text-rose-600" href="/signup">Create your account</a></p>
</div>
<p className="mx-auto mt-5 max-w-md text-center text-xs text-slate-500">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
</section>
</div>

    </main>
  );
}
