import type { ReactNode } from "react";

/** One titled section of the /design gallery. */
export function GallerySection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-edge py-10 first:border-t-0">
      <h2 id={id} className="text-2xl font-bold text-brand-navy">
        {title}
      </h2>
      <p className="mt-1 max-w-2xl text-ink-muted">{intro}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** A labelled group of examples inside a section. */
export function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      {children}
    </div>
  );
}
