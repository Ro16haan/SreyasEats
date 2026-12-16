import { Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  Badge,
  DemoBadge,
  FoodMark,
  OrderStatusBadge,
  PaymentStatusBadge,
  SimulatedBadge,
} from "../../design-system/components/Badge";
import { Button, type ButtonVariant } from "../../design-system/components/Button";
import { Card } from "../../design-system/components/Card";
import { Input } from "../../design-system/components/Input";
import { SearchField } from "../../design-system/components/SearchField";
import { Select } from "../../design-system/components/Select";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "../../design-system/status";
import { formatPaise } from "../../lib/money";
import { Example, GallerySection } from "./GallerySection";

/**
 * Phase 2, Step 4: the core components in every variant and state.
 * All names, slots and prices on this page are DEMO placeholders.
 */

const buttonVariants: { variant: ButtonVariant; label: string; use: string }[] = [
  { variant: "primary", label: "Place order", use: "The one main action on a screen" },
  { variant: "secondary", label: "View menu", use: "Other important actions" },
  { variant: "ghost", label: "Cancel", use: "Low-emphasis actions" },
  { variant: "danger", label: "Reject order", use: "Destructive actions" },
];

const demoSlots = [
  { value: "1230", label: "12:30 – 12:45 (DEMO)" },
  { value: "1245", label: "12:45 – 1:00 (DEMO)" },
  { value: "1300", label: "1:00 – 1:15 (DEMO, full)", disabled: true },
];

const panel = "rounded-card border border-edge bg-surface p-4 shadow-soft-sm sm:p-6";

export default function ComponentsGallery() {
  const [search, setSearch] = useState("dosa");
  const [taps, setTaps] = useState(0);

  return (
    <>
      <GallerySection
        id="buttons"
        title="Buttons"
        intro="Four variants. Every button is at least 44 px tall, shows a clear focus ring with the keyboard, and has loading and disabled states."
      >
        <div className={panel}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="text-ink-muted">
                  <th scope="col" className="pr-4 pb-3 font-medium">
                    Variant
                  </th>
                  <th scope="col" className="pr-4 pb-3 font-medium">
                    Default
                  </th>
                  <th scope="col" className="pr-4 pb-3 font-medium">
                    Loading
                  </th>
                  <th scope="col" className="pb-3 font-medium">
                    Disabled
                  </th>
                </tr>
              </thead>
              <tbody>
                {buttonVariants.map((b) => (
                  <tr key={b.variant} className="border-t border-edge">
                    <th scope="row" className="py-3 pr-4 align-middle font-normal">
                      <span className="block font-bold capitalize">{b.variant}</span>
                      <span className="text-ink-muted">{b.use}</span>
                    </th>
                    <td className="py-3 pr-4">
                      <Button variant={b.variant}>{b.label}</Button>
                    </td>
                    <td className="py-3 pr-4">
                      <Button variant={b.variant} loading>
                        {b.label}
                      </Button>
                    </td>
                    <td className="py-3">
                      <Button variant={b.variant} disabled>
                        {b.label}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={`${panel} mt-4`}>
          <Example title="Sizes, icons and full width">
            <div className="flex flex-wrap items-center gap-3">
              <Button icon={Plus}>Add</Button>
              <Button size="lg" icon={ShoppingBag}>
                View cart · {formatPaise(16500)}
              </Button>
              <Button variant="secondary" icon={Plus}>
                Add item
              </Button>
              <Button variant="danger" icon={Trash2}>
                Remove
              </Button>
            </div>
            <div className="mt-4 max-w-sm">
              <Button size="lg" fullWidth>
                Place order
              </Button>
            </div>
          </Example>
        </div>
      </GallerySection>

      <GallerySection
        id="fields"
        title="Form fields"
        intro="Input, Select and Search field. Each has a label, optional helper text, and an error state announced to screen readers."
      >
        <div className={`${panel} grid gap-6 md:grid-cols-2`}>
          <Example title="Input">
            <div className="space-y-4">
              <Input label="Full name" placeholder="Your name" helper="As on your college ID." />
              <Input label="Roll number" required defaultValue="DEMO-0042" />
              <Input
                label="College email"
                type="email"
                defaultValue="student@"
                error="Enter a complete email address."
              />
              <Input label="Phone (optional)" disabled defaultValue="Not editable yet" />
            </div>
          </Example>

          <Example title="Select">
            <div className="space-y-4">
              <Select
                label="Pickup slot"
                placeholder="Choose a slot"
                options={demoSlots}
                helper="Only slots with free places can be chosen."
              />
              <Select label="Pickup slot" options={demoSlots} defaultValue="1245" />
              <Select
                label="Staffroom"
                placeholder="Choose a staffroom"
                options={[{ value: "a", label: "DEMO Staffroom A" }]}
                error="Choose where to deliver."
              />
              <Select label="Pickup slot" options={demoSlots} disabled />
            </div>
          </Example>

          <Example title="Search field">
            <div className="space-y-4">
              <SearchField
                label="Search the menu"
                placeholder="Search food and categories"
                value={search}
                onValueChange={setSearch}
              />
              <SearchField
                label="Search orders"
                hideLabel={false}
                placeholder="Order number or name"
                value=""
                onValueChange={() => {}}
                helper="The label can be shown or hidden."
              />
              <SearchField
                label="Search the menu"
                placeholder="Search is unavailable"
                value=""
                onValueChange={() => {}}
                disabled
              />
            </div>
          </Example>

          <Example title="Keyboard check">
            <p className="text-ink-muted">
              Press Tab to move through this page. Every button, field and interactive card shows a
              royal-blue focus ring, and errors are linked to their fields for screen readers.
            </p>
          </Example>
        </div>
      </GallerySection>

      <GallerySection
        id="cards"
        title="Cards"
        intro="Plain for content, glass for bars that float above content, interactive for whole-card buttons and links."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <p className="font-bold">Plain card</p>
            <p className="mt-1 text-sm text-ink-muted">Solid surface, soft shadow, visible edge.</p>
          </Card>

          <div className="relative overflow-hidden rounded-card border border-edge">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 25% 30%, var(--color-brand-gold) 0 22%, transparent 23%), radial-gradient(circle at 80% 75%, var(--color-cream-400) 0 28%, transparent 29%), var(--color-cream-200)",
              }}
            />
            <Card variant="glass" className="relative m-3">
              <p className="font-bold">Glass card</p>
              <p className="mt-1 text-sm">Frosted; content shows through softly.</p>
            </Card>
          </div>

          <Card variant="interactive" onClick={() => setTaps((n) => n + 1)}>
            <p className="font-bold">Interactive card</p>
            <p className="mt-1 text-sm text-ink-muted">
              Hover, press or use the keyboard. Pressed {taps} {taps === 1 ? "time" : "times"}.
            </p>
          </Card>
        </div>
      </GallerySection>

      <GallerySection
        id="badges"
        title="Badges"
        intro="Every status has its own words and icon, so meaning never depends on colour alone."
      >
        <div className={panel}>
          <Example title={`Order status (${ORDER_STATUSES.length})`}>
            <ul className="flex flex-wrap gap-2">
              {ORDER_STATUSES.map((status) => (
                <li key={status}>
                  <OrderStatusBadge status={status} />
                </li>
              ))}
            </ul>
          </Example>

          <Example title={`Payment status (${PAYMENT_STATUSES.length})`}>
            <ul className="flex flex-wrap gap-2">
              {PAYMENT_STATUSES.map((status) => (
                <li key={status}>
                  <PaymentStatusBadge status={status} />
                </li>
              ))}
            </ul>
          </Example>

          <Example title="Labels and food markers">
            <div className="flex flex-wrap items-center gap-3">
              <DemoBadge />
              <DemoBadge>DEMO menu</DemoBadge>
              <SimulatedBadge />
              <SimulatedBadge>SIMULATED payment</SimulatedBadge>
              <FoodMark veg showLabel />
              <FoodMark veg={false} showLabel />
              <FoodMark veg />
              <FoodMark veg={false} />
            </div>
          </Example>

          <Example title="Plain badge tones">
            <div className="flex flex-wrap gap-2">
              <Badge tone="info">Info</Badge>
              <Badge tone="success">Success</Badge>
              <Badge tone="warning">Warning</Badge>
              <Badge tone="danger">Danger</Badge>
              <Badge tone="neutral">Neutral</Badge>
            </div>
          </Example>
        </div>
      </GallerySection>
    </>
  );
}
