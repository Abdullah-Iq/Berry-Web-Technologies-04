import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer aria-label="Site footer" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-black text-xl">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-600 text-white">B</span>Berry
          </div>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
            A responsive website enhanced with React, React Router, Tailwind CSS, JavaScript CRUD, Local Storage and Axios API integration.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Explore</h2>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
            <Link to="/" className="hover:text-rose-600">Home</Link>
            <Link to="/about" className="hover:text-rose-600">About</Link>
            <Link to="/contact" className="hover:text-rose-600">Contact</Link>
            <Link to="/workspace" className="hover:text-rose-600">Workspace</Link>
          </div>
          <p className="mt-5 text-xs text-slate-400">© {new Date().getFullYear()} Berry</p>
        </div>
      </div>
    </footer>
  );
}
