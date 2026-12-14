import { useEffect, useRef } from "react";
import { initializePageFeatures } from "../../utils/pageFeatures";

export default function Contact() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = "Contact | Berry";
    return initializePageFeatures(rootRef.current, "contact");
  }, []);

  return (
    <main ref={rootRef}>

<section className="bg-rose-600 py-16 text-white"><header><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><span className="text-sm font-bold uppercase tracking-widest text-rose-100">Contact</span><h1 className="mt-3 text-5xl font-black">Let's talk.</h1><p className="mt-4 max-w-2xl text-rose-100">Send a message using the form below. Submissions are handled through Formspree.</p></div></header></section>
<section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
<aside className="lg:col-span-2">
<div className="rounded-3xl bg-slate-900 p-8 text-white"><h2 className="text-2xl font-black">Get in touch</h2><p className="mt-3 text-sm leading-6 text-slate-400">Use the contact form to send your message. Your submission is delivered through the connected Formspree form.</p><div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/70 p-5"><p className="text-sm font-bold">What you can send</p><ul className="mt-4 space-y-3 text-sm text-slate-400"><li>• General questions</li><li>• Project or service inquiries</li><li>• Feedback and suggestions</li></ul></div></div>
<div className="mt-6 grid grid-cols-3 gap-3"><article><div className="rounded-xl border bg-white p-4 text-center text-xl">✉️<p className="mt-1 text-xs text-slate-500">Message</p></div></article><article><div className="rounded-xl border bg-white p-4 text-center text-xl">📝<p className="mt-1 text-xs text-slate-500">Inquiry</p></div></article><article><div className="rounded-xl border bg-white p-4 text-center text-xl">✓<p className="mt-1 text-xs text-slate-500">Response</p></div></article></div>
</aside>
<div className="rounded-3xl border bg-white p-6 shadow-sm lg:col-span-3 sm:p-8">
<div className="mb-7"><h2 className="text-2xl font-black">Send a message</h2><p className="mt-2 text-sm text-slate-500">All fields marked with * are required.</p></div>
<form action="https://formspree.io/f/xwlpyboq" className="space-y-5" id="contact-form" method="POST">
<div className="grid gap-5 sm:grid-cols-2"><div><label className="text-sm font-bold">Full name *</label><input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" name="name" placeholder="Your name" required type="text" /></div><div><label className="text-sm font-bold">Email *</label><input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" name="email" placeholder="you@example.com" required type="email" /></div></div>
<div><label className="text-sm font-bold">Subject *</label><input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" name="subject" placeholder="How can we help?" required type="text" /></div>
<div><label className="text-sm font-bold">Message *</label><textarea className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" name="message" placeholder="Write your message..." required rows="6"></textarea></div>
<label className="flex items-start gap-3 text-sm text-slate-500"><input className="mt-1 h-4 w-4 accent-rose-600" required type="checkbox" /> I agree that my information may be used to respond to my message.</label>
<button className="w-full rounded-xl bg-rose-600 px-5 py-3.5 font-bold text-white hover:bg-rose-700" type="submit">Send Message →</button>
<div aria-live="polite" id="form-status"></div>
</form></div></section>

    </main>
  );
}
