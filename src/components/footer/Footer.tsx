export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} <span className="text-slate-300">Nitesh Mishra</span>. All
          rights reserved.
        </p>
        <p className="text-[11px]">
          Crafted with Next.js, TypeScript, Tailwind, Framer Motion, GSAP &amp; Three.js.
        </p>
      </div>
    </footer>
  );
};

