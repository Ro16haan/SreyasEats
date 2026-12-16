import { useState, useSyncExternalStore, type ReactNode } from "react";
import { AA_THRESHOLD, contrastRatio, passesAA } from "../../design-system/contrast";
import {
  colourGroups,
  contrastPairs,
  readColourToken,
  type ColourToken,
} from "../../design-system/tokenCatalog";
import { formatPaise } from "../../lib/money";

/**
 * /design — the SreyasEats design-system gallery (Phase 2, Step 3).
 * Shows every token with its real CSS value and checks colour contrast live.
 * Components (buttons, cards, badges) are added in Step 4 and 5.
 */

function Section({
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
    <section aria-labelledby={id} className="py-10 border-t border-edge first:border-t-0">
      <h2 id={id} className="text-2xl font-bold text-brand-navy">
        {title}
      </h2>
      <p className="mt-1 max-w-2xl text-ink-muted">{intro}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Swatch({ token, value }: { token: ColourToken; value: string }) {
  return (
    <li className="overflow-hidden rounded-card border border-edge bg-surface shadow-soft-sm">
      <div
        className="h-20 border-b border-edge"
        style={{ backgroundColor: `var(--color-${token.name})` }}
      />
      <div className="p-3">
        <p className="font-bold">{token.label}</p>
        <p className="font-mono text-xs text-ink-muted sm:text-sm">
          <span className="block">{token.name}</span>
          <span className="block">{value.toUpperCase()}</span>
        </p>
        <p className="mt-1 text-sm">{token.use}</p>
      </div>
    </li>
  );
}

const typeScale = [
  { className: "text-xs", px: 12, sample: "Order #SE-20261215-0042" },
  { className: "text-sm", px: 14, sample: "Ready in about 8 minutes" },
  { className: "text-base", px: 16, sample: "Masala dosa with coconut chutney" },
  { className: "text-lg", px: 18, sample: "Your order is being prepared" },
  { className: "text-xl", px: 20, sample: "Today's menu" },
  { className: "text-2xl", px: 24, sample: "Pickup at 12:30" },
  { className: "text-3xl", px: 30, sample: "Tap. Order. Eat." },
];

const spacingSteps = [1, 2, 3, 4, 6, 8, 12];

const radii = [
  { token: "input", use: "Inputs" },
  { token: "button", use: "Buttons" },
  { token: "card", use: "Cards" },
  { token: "sheet", use: "Bottom sheets" },
];

const durations = [
  { token: "--duration-fast", value: "150ms", use: "Taps, toggles" },
  { token: "--duration-base", value: "200ms", use: "Cards, sheets" },
  { token: "--duration-slow", value: "250ms", use: "Page and status changes" },
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

function readAllTokenValues(): Record<string, string> {
  const names = new Set<string>();
  colourGroups.forEach((group) => group.tokens.forEach((t) => names.add(t.name)));
  contrastPairs.forEach((p) => {
    names.add(p.foreground);
    names.add(p.background);
  });
  return Object.fromEntries([...names].map((name) => [name, readColourToken(name)]));
}

export default function DesignGallery() {
  const [values] = useState(readAllTokenValues);
  const reducedMotion = usePrefersReducedMotion();

  const checks = contrastPairs.map((pair) => {
    let ratio = Number.NaN;
    try {
      ratio = contrastRatio(values[pair.foreground], values[pair.background]);
    } catch {
      // A token that cannot be read counts as a failure instead of breaking the page.
    }
    return { ...pair, ratio, pass: Number.isFinite(ratio) && passesAA(ratio, pair.use) };
  });
  const requiredChecks = checks.filter((c) => !c.forbidden);
  const failures = requiredChecks.filter((c) => !c.pass).length;

  return (
    <div className="min-h-svh bg-canvas">
      <header className="sticky top-0 z-10 glass border-x-0 border-t-0">
        <div className="mx-auto flex max-w-(--content-max) flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="text-lg font-bold text-brand-navy">
            SreyasEats <span className="font-medium text-ink-muted">Design system</span>
          </p>
          <span className="rounded-full bg-demo px-3 py-1 text-xs font-bold tracking-wide text-demo-ink">
            DEMO · development preview
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-(--content-max) px-4 pb-16">
        <div className="pt-10">
          <h1 className="text-3xl font-bold text-brand-navy">Tap. Order. Eat.</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">
            Every colour, size and effect SreyasEats uses, read live from tokens.css. Components are
            added in Steps 4 and 5.
          </p>
        </div>

        <Section
          id="colours"
          title="Colours"
          intro="Values are read from the CSS at runtime, so this page always matches tokens.css."
        >
          {colourGroups.map((group) => (
            <div key={group.title} className="mb-8">
              <h3 className="mb-3 text-lg font-bold">{group.title}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
                {group.tokens.map((token) => (
                  <Swatch key={token.name} token={token} value={values[token.name]} />
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section
          id="contrast"
          title="Contrast checks (WCAG AA)"
          intro={`Text needs at least ${AA_THRESHOLD.text}:1; large text, input borders and focus rings need ${AA_THRESHOLD["large-text-or-ui"]}:1.`}
        >
          <p
            role="status"
            className={`mb-4 inline-block rounded-button px-4 py-2 font-bold ${failures === 0 ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`}
          >
            {failures === 0
              ? `All ${requiredChecks.length} required pairs pass AA`
              : `${failures} of ${requiredChecks.length} required pairs fail AA`}
          </p>
          <div className="overflow-x-auto rounded-card border border-edge bg-surface shadow-soft-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream-100 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Sample
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Where
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Text / background
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Needs
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Ratio
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {checks.map((c) => (
                  <tr
                    key={`${c.foreground}-${c.background}-${c.use}`}
                    className="border-t border-edge"
                  >
                    <td className="px-4 py-3">
                      <span
                        className="inline-block rounded-input px-3 py-1 font-bold"
                        style={{
                          color: `var(--color-${c.foreground})`,
                          backgroundColor: `var(--color-${c.background})`,
                          boxShadow: "inset 0 0 0 1px var(--color-edge)",
                        }}
                      >
                        Aa ₹45
                      </span>
                    </td>
                    <td className="px-4 py-3">{c.where}</td>
                    <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                      {c.foreground} / {c.background}
                    </td>
                    <td className="px-4 py-3 tabular-nums">{AA_THRESHOLD[c.use]}:1</td>
                    <td className="px-4 py-3 font-bold tabular-nums">
                      {Number.isFinite(c.ratio) ? `${c.ratio.toFixed(2)}:1` : "Can't read"}
                    </td>
                    <td className="px-4 py-3 font-bold">
                      {c.forbidden ? (
                        <span className="text-danger">✕ Fails, forbidden pair</span>
                      ) : c.pass ? (
                        <span className="text-success">✓ Pass</span>
                      ) : (
                        <span className="text-danger">✕ Fail</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="type"
          title="Typography"
          intro="DM Sans everywhere, self-hosted. Prices and times use tabular numbers so digits line up."
        >
          <ul className="space-y-4 rounded-card border border-edge bg-surface p-6 shadow-soft-sm">
            {typeScale.map((t) => (
              <li key={t.className} className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <span className="w-36 shrink-0 font-mono text-xs text-ink-muted">
                  {t.className} · {t.px}px
                </span>
                <span className={t.className}>{t.sample}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { weight: "font-normal", label: "Regular 400", use: "Body text" },
              { weight: "font-medium", label: "Medium 500", use: "Labels, tabs" },
              { weight: "font-bold", label: "Bold 700", use: "Headings, prices" },
            ].map((w) => (
              <div
                key={w.weight}
                className="rounded-card border border-edge bg-surface p-4 shadow-soft-sm"
              >
                <p className={`text-xl ${w.weight}`}>Paneer butter masala</p>
                <p className="mt-1 text-sm text-ink-muted">
                  {w.label} · {w.use}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-card border border-edge bg-surface p-4 shadow-soft-sm">
            <p className="mb-2 text-sm text-ink-muted">
              Tabular numbers (DEMO prices, formatted from paise)
            </p>
            <ul className="w-56 space-y-1 font-bold tabular-nums">
              {[4500, 12000, 6550].map((paise) => (
                <li key={paise} className="flex justify-between">
                  <span>{paise} paise</span>
                  <span>{formatPaise(paise)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="spacing"
          title="Spacing"
          intro="A 4 px scale. Tailwind classes such as p-4 and gap-6 use these steps."
        >
          <ul className="space-y-2 rounded-card border border-edge bg-surface p-6 shadow-soft-sm">
            {spacingSteps.map((step) => (
              <li key={step} className="flex items-center gap-4">
                <span className="w-24 font-mono text-xs text-ink-muted">
                  {step} · {step * 4}px
                </span>
                <span
                  className="h-4 rounded-input bg-brand-royal"
                  style={{ width: `calc(var(--spacing) * ${step})` }}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="shape"
          title="Radius, depth and glass"
          intro="Soft-depth shadows on cards; frosted glass only where content scrolls underneath."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {radii.map((r) => (
              <div
                key={r.token}
                className="flex h-28 flex-col justify-end border border-edge bg-surface p-4 shadow-soft-sm"
                style={{ borderRadius: `var(--radius-${r.token})` }}
              >
                <p className="font-bold">rounded-{r.token}</p>
                <p className="text-sm text-ink-muted">{r.use}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {["soft-sm", "soft-md", "soft-lg"].map((s) => (
              <div
                key={s}
                className="rounded-card border border-edge bg-surface p-6"
                style={{ boxShadow: `var(--shadow-${s})` }}
              >
                <p className="font-bold">shadow-{s}</p>
                <p className="text-sm text-ink-muted">
                  {s === "soft-sm"
                    ? "Resting cards"
                    : s === "soft-md"
                      ? "Raised cards, menus"
                      : "Sheets, dialogs"}
                </p>
              </div>
            ))}
          </div>
          <div className="relative mt-6 h-48 overflow-hidden rounded-card border border-edge">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 20% 30%, var(--color-brand-gold) 0 18%, transparent 19%), radial-gradient(circle at 70% 60%, var(--color-cream-400) 0 22%, transparent 23%), radial-gradient(circle at 45% 85%, var(--color-nonveg) 0 10%, transparent 11%), var(--color-cream-200)",
              }}
            />
            <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-sheet px-4 py-3 shadow-soft-md">
              <span className="font-bold text-brand-navy">2 items · {formatPaise(16500)}</span>
              <span className="rounded-button bg-brand-gold px-4 py-2 font-bold text-brand-ink">
                View cart
              </span>
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-demo px-3 py-1 text-xs font-bold text-demo-ink">
              DEMO glass bar preview
            </span>
          </div>
        </Section>

        <Section
          id="motion"
          title="Motion"
          intro="Short, subtle transitions with one easing curve. Hover or focus the card to see a lift."
        >
          <p
            className="mb-4 inline-block rounded-button bg-info-soft px-4 py-2 text-sm font-bold text-info"
            role="status"
          >
            Reduced motion on this device: {reducedMotion ? "ON (animations are instant)" : "OFF"}
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {durations.map((d) => (
              <button
                key={d.token}
                type="button"
                className="rounded-card border border-edge bg-surface p-4 text-left shadow-soft-sm transition-[translate,box-shadow] ease-standard hover:-translate-y-1 hover:shadow-soft-lg focus-visible:-translate-y-1"
                style={{ transitionDuration: `var(${d.token})` }}
              >
                <p className="font-bold">{d.value}</p>
                <p className="font-mono text-xs text-ink-muted">{d.token}</p>
                <p className="mt-1 text-sm">{d.use}</p>
              </button>
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}
