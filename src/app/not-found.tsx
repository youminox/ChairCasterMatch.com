import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#cbd5e1] bg-white p-8 shadow-sm">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
          404 · Page Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#091926]">
          Caster Guide Not Found
        </h1>
        <p className="mt-3 text-sm text-[#475569]">
          Use our live Chair Caster Finder to match your stem size (11×22 mm universal vs 10×22 mm
          IKEA vs threaded) and calculate your exact seat-height change.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/#finder" className="btn btn-primary text-xs">
            Open Chair Caster Finder
          </Link>
          <Link href="/guides/" className="btn btn-ghost text-xs">
            Browse All Guides
          </Link>
        </div>
      </div>
    </div>
  );
}
