import Link from "next/link";

export const legalEmail = "ypodev.official@gmail.com";

/** The day the current texts went live. Change it whenever either text changes. */
export const legalEffectiveDate = { iso: "2026-12-29", label: "29 December 2026" };

const pages = [
  { href: "/focustrace/privacy", label: "Privacy Policy" },
  { href: "/focustrace/terms", label: "Terms of Use" }
] as const;

export const legalLink =
  "font-semibold text-clay underline decoration-rose/50 underline-offset-4 hover:decoration-rose";

type LegalPageLayoutProps = {
  title: (typeof pages)[number]["label"];
  children: React.ReactNode;
};

export function LegalPageLayout({ title, children }: LegalPageLayoutProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-petal pb-8">
        <div className="flex items-center gap-3">
          <img src="/focustrace/icon.svg" alt="" width={48} height={48} className="rounded-xl" />
          <span className="font-display text-2xl font-semibold text-charcoal">FocusTrace</span>
        </div>
        <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-warm-gray">
          Effective date:{" "}
          <time dateTime={legalEffectiveDate.iso}>{legalEffectiveDate.label}</time>
          <br />
          Developer: Stepan Demianenko (YpoDev)
        </p>
        <nav aria-label="FocusTrace legal pages" className="mt-6 flex flex-wrap gap-2">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={page.label === title ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-full border border-petal bg-white/75 px-5 text-sm font-semibold text-clay transition hover:border-rose aria-[current=page]:border-clay aria-[current=page]:bg-clay aria-[current=page]:text-white"
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="mt-8 grid gap-4 break-words text-base leading-7 text-charcoal">
        {children}
      </div>

      <footer className="mt-12 border-t border-petal pt-6">
        <Link href="/projects/focustrace" className={legalLink}>
          About the FocusTrace project
        </Link>
      </footer>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 grid gap-4">
      <h2 className="font-display text-2xl font-semibold text-charcoal">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: React.ReactNode }) {
  return <ul className="grid list-disc gap-3 pl-5 marker:text-rose">{children}</ul>;
}

export function LegalContact() {
  return (
    <LegalSection title="Contact">
      <p>
        Stepan Demianenko (YpoDev)
        <br />
        <a className={legalLink} href={`mailto:${legalEmail}`}>
          {legalEmail}
        </a>
      </p>
    </LegalSection>
  );
}
