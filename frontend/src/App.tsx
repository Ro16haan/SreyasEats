import { MotionConfig } from "motion/react";
import { ToastProvider } from "./design-system/components/Toast";
import DesignGallery from "./features/designGallery/DesignGallery";

/**
 * App-wide providers:
 * - MotionConfig reducedMotion="user": when the device asks for reduced motion,
 *   Motion skips movement and scaling and keeps only gentle fades.
 * - ToastProvider: lets any screen show a notification with useToast().
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Page />
      </ToastProvider>
    </MotionConfig>
  );
}

/**
 * Temporary page switch for Phase 2.
 * Real routing (React Router, the four portals) arrives in Step 6;
 * until then /design shows the design-system gallery and every other
 * address shows a short placeholder.
 */
function Page() {
  if (window.location.pathname.startsWith("/design")) {
    return <DesignGallery />;
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-4 px-6">
      <p className="w-fit rounded-full bg-demo px-3 py-1 text-xs font-bold text-demo-ink">
        DEMO · development preview
      </p>
      <h1 className="text-3xl font-bold text-brand-navy">SreyasEats</h1>
      <p className="text-lg">Tap. Order. Eat.</p>
      <p className="text-ink-muted">
        The student, faculty, vendor and admin portals are built in later steps.
      </p>
      <a className="w-fit font-bold text-brand-royal underline underline-offset-4" href="/design">
        Open the design system
      </a>
    </main>
  );
}
