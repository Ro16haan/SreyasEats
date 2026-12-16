import { ClipboardList, SearchX, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { DemoRibbon, SimulatedBanner } from "../../design-system/components/Banners";
import { BottomSheet } from "../../design-system/components/BottomSheet";
import { Button } from "../../design-system/components/Button";
import { CartPreviewBar } from "../../design-system/components/CartPreviewBar";
import { EmptyState } from "../../design-system/components/EmptyState";
import { FoodCard } from "../../design-system/components/FoodCard";
import { Modal } from "../../design-system/components/Modal";
import { Select } from "../../design-system/components/Select";
import { FoodCardSkeleton, LoadingRegion, Skeleton } from "../../design-system/components/Skeleton";
import { StatusTimeline } from "../../design-system/components/StatusTimeline";
import { ORDER_STATUSES, orderStatusMeta, type OrderStatus } from "../../design-system/status";
import type { Fulfilment } from "../../design-system/timeline";
import { useToast } from "../../design-system/toastContext";
import { demoMenu } from "../../demo/menu.demo";
import { formatPaise } from "../../lib/money";
import { Example, GallerySection } from "./GallerySection";

/**
 * Phase 2, Step 5: composite components and motion.
 * Everything here uses DEMO data. Nothing is sent anywhere: the cart lives
 * only on this page, and buttons that need later phases say so.
 */

const MAX_PER_ITEM = 5;
const panel = "rounded-card border border-edge bg-surface p-4 shadow-soft-sm sm:p-6";

const pickupStatuses: OrderStatus[] = ORDER_STATUSES.filter(
  (s) => s !== "OUT_FOR_DELIVERY" && s !== "DELIVERED" && s !== "DELIVERY_FAILED",
);

export default function CompositesGallery() {
  const { showToast } = useToast();

  /* DEMO cart: item id -> quantity. Starts with one dosa so the stepper is visible. */
  const [cart, setCart] = useState<Record<string, number>>({ "demo-dosa": 1 });
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const totalPaise = demoMenu.reduce(
    (sum, item) => sum + item.pricePaise * (cart[item.id] ?? 0),
    0,
  );

  function setQuantity(id: string, quantity: number) {
    setCart((current) => ({ ...current, [id]: quantity }));
  }

  const [fulfilment, setFulfilment] = useState<Fulfilment>("PICKUP");
  const [status, setStatus] = useState<OrderStatus>("PREPARING");
  const [paidOnline, setPaidOnline] = useState(true);
  const statusOptions = fulfilment === "PICKUP" ? pickupStatuses : ORDER_STATUSES;

  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <GallerySection
        id="food-cards"
        title="Food cards"
        intro="The centrepiece of the student menu. Try it: add items, change quantities up to the limit of 5, and watch the cart preview. Illustrations are DEMO placeholders, not canteen photos."
      >
        <Example title="Menu grid (vertical cards)">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {demoMenu.map((item) => (
              <li key={item.id}>
                <FoodCard
                  item={item}
                  quantity={cart[item.id] ?? 0}
                  maxQuantity={MAX_PER_ITEM}
                  onQuantityChange={(quantity) => setQuantity(item.id, quantity)}
                />
              </li>
            ))}
          </ul>
          <div className="sticky bottom-4 z-5 mx-auto mt-4 max-w-xl">
            <CartPreviewBar
              itemCount={itemCount}
              totalPaise={totalPaise}
              onViewCart={() => setSheetOpen(true)}
            />
          </div>
        </Example>

        <Example title="Phone list (horizontal cards)">
          <ul className="mx-auto flex max-w-md flex-col gap-3">
            {demoMenu.slice(0, 3).map((item) => (
              <li key={item.id}>
                <FoodCard
                  layout="horizontal"
                  item={item}
                  quantity={cart[item.id] ?? 0}
                  maxQuantity={MAX_PER_ITEM}
                  onQuantityChange={(quantity) => setQuantity(item.id, quantity)}
                />
              </li>
            ))}
          </ul>
        </Example>

        <Example title="Loading (skeleton)">
          <LoadingRegion label="Loading menu">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <FoodCardSkeleton />
              <FoodCardSkeleton />
              <div className={`${panel} flex flex-col gap-3 sm:col-span-2`}>
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </LoadingRegion>
        </Example>
      </GallerySection>

      <GallerySection
        id="timeline"
        title="Status timeline"
        intro="Order tracking for pickup and delivery. Choose any status to see how it is shown, including the counter fallback after a failed delivery."
      >
        <div className={`${panel} grid gap-6 md:grid-cols-2`}>
          <div className="space-y-4">
            <Select
              label="Order type"
              value={fulfilment}
              onChange={(event) => {
                const next = event.target.value as Fulfilment;
                setFulfilment(next);
                if (next === "PICKUP" && !pickupStatuses.includes(status)) setStatus("READY");
              }}
              options={[
                { value: "PICKUP", label: "Student pickup" },
                { value: "DELIVERY", label: "Faculty staffroom delivery" },
              ]}
            />
            <Select
              label="Order status"
              value={status}
              onChange={(event) => setStatus(event.target.value as OrderStatus)}
              options={statusOptions.map((s) => ({ value: s, label: orderStatusMeta[s].label }))}
            />
            <Select
              label="Payment"
              value={paidOnline ? "online" : "offline"}
              onChange={(event) => setPaidOnline(event.target.value === "online")}
              options={[
                { value: "online", label: "Paid online (SIMULATED)" },
                { value: "offline", label: "Pay at counter or on delivery" },
              ]}
            />
          </div>
          <StatusTimeline fulfilment={fulfilment} status={status} paidOnline={paidOnline} />
        </div>
      </GallerySection>

      <GallerySection
        id="dialogs"
        title="Modal and bottom sheet"
        intro="Both trap keyboard focus, close with Esc, the close button or a tap outside, and return focus to the button that opened them. On phones the modal becomes a bottom sheet."
      >
        <div className={`${panel} flex flex-wrap gap-3`}>
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Button variant="secondary" onClick={() => setSheetOpen(true)}>
            Open bottom sheet (DEMO cart)
          </Button>
        </div>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Cancel this order?"
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Keep order
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setModalOpen(false);
                  showToast({
                    tone: "info",
                    title: "Preview only",
                    description: "Real cancelling arrives with the backend in a later phase.",
                  });
                }}
              >
                Cancel order
              </Button>
            </>
          }
        >
          <p>
            You can cancel until the canteen starts preparing your food. Online payments are
            refunded in full.
          </p>
        </Modal>

        <BottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title="Your cart (DEMO)"
          footer={
            <Button
              size="lg"
              fullWidth
              disabled={itemCount === 0}
              onClick={() => {
                setSheetOpen(false);
                showToast({
                  tone: "info",
                  title: "Preview only",
                  description: "Checkout is built in Phase 3.",
                });
              }}
            >
              Checkout · {formatPaise(totalPaise)}
            </Button>
          }
        >
          {itemCount === 0 ? (
            <p className="text-ink-muted">Your cart is empty. Add something from the food cards.</p>
          ) : (
            <ul className="divide-y divide-edge">
              {demoMenu
                .filter((item) => (cart[item.id] ?? 0) > 0)
                .map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-bold">{item.name}</span>
                      <span className="text-sm text-ink-muted tabular-nums">
                        {cart[item.id]} × {formatPaise(item.pricePaise)}
                      </span>
                    </span>
                    <span className="font-bold tabular-nums">
                      {formatPaise(item.pricePaise * cart[item.id])}
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </BottomSheet>
      </GallerySection>

      <GallerySection
        id="toasts"
        title="Toasts"
        intro="Short notifications. Screen readers announce them; errors are announced at once. They pause while hovered or focused, and can be dismissed."
      >
        <div className={`${panel} flex flex-wrap gap-3`}>
          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                tone: "success",
                title: "Added to cart",
                description: "Masala Dosa (DEMO)",
              })
            }
          >
            Show success
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                tone: "info",
                title: "Your order is being prepared",
                description: "We will tell you when it is ready.",
              })
            }
          >
            Show info
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                tone: "error",
                title: "That slot is now full",
                description: "Please choose another pickup time.",
              })
            }
          >
            Show error
          </Button>
        </div>
      </GallerySection>

      <GallerySection
        id="empty-states"
        title="Empty states"
        intro="Friendly messages for lists with nothing in them, each with one helpful next step."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <EmptyState
            icon={ClipboardList}
            title="No orders yet"
            description="When you place an order, you can track it here."
            action={<Button>Browse the menu</Button>}
          />
          <EmptyState
            icon={SearchX}
            title="Nothing matches “pasta”"
            description="Check the spelling or try a category instead."
            action={<Button variant="secondary">Clear search</Button>}
          />
          <EmptyState
            icon={UtensilsCrossed}
            title="The canteen is closed"
            description="You can still look at the menu. Ordering opens with the canteen."
          />
        </div>
      </GallerySection>

      <GallerySection
        id="banners"
        title="DEMO and SIMULATED banners"
        intro="Always-visible labels required by Phase 0, so placeholder data and simulated payments can never be mistaken for the real thing."
      >
        <div className="space-y-4">
          <div className="overflow-hidden rounded-card border border-edge shadow-soft-sm">
            <DemoRibbon />
          </div>
          <div className="overflow-hidden rounded-card border border-edge shadow-soft-sm">
            <SimulatedBanner />
          </div>
        </div>
      </GallerySection>
    </>
  );
}
