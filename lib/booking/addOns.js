// Extras a customer can add to their visit on the "While we're there" step, for
// less than booking them on their own. The Kpital OS booking API keeps the same
// list (backend src/booking/addOns.js) and saves its own prices: keep the two in
// step. The "usually" price is the site's price list, so it moves with it.
import { Droplets, Gamepad2 } from "lucide-react";
import { formatPrice, getService } from "@/lib/services";

const CONSOLE_REPAIRS = ["hdmi", "hdmi_liquid_metal", "hdmi_deep_clean_liquid_metal", "deep_clean", "deep_clean_liquid_metal", "fan_connector", "other"];
const PS5S = ["ps5", "ps5_slim", "ps5_pro"];

// A repair's price on the site's price list (lib/services), or null.
export function listPrice(priceId) {
  try {
    return getService(priceId).price;
  } catch {
    return null;
  }
}

export const ADD_ONS = {
  // Fresh liquid metal while the PS5 is already open for its HDMI port.
  liquid_metal: { icon: Droplets, price: 30, regularPrice: listPrice("deep-clean-liquid-metal"), services: ["hdmi"], devices: PS5S, maxQty: 1 },
  // A controller's stick drift fixed on the same visit.
  controller_drift: { icon: Gamepad2, price: 40, regularPrice: listPrice("stick-drift"), services: CONSOLE_REPAIRS, devices: null, maxQty: 4 },
};

// The extras offered with this repair on this device, in the order shown.
export function addOnsFor(service, deviceId) {
  return Object.keys(ADD_ONS).filter((id) => {
    const addOn = ADD_ONS[id];
    return addOn.services.includes(service) && (!addOn.devices || addOn.devices.includes(deviceId));
  });
}

// picked: { liquid_metal: 1, controller_drift: 2 } -> [{ id, qty }], only what is offered.
export function pickedList(picked, offered) {
  return offered.filter((id) => picked[id] > 0).map((id) => ({ id, qty: Math.min(picked[id], ADD_ONS[id].maxQty) }));
}

// What the extras save against their usual prices: liquid metal $69.99, $5 a controller.
export function extrasSavings(list) {
  const saved = list.reduce((sum, item) => {
    const addOn = ADD_ONS[item.id];
    const price = item.price ?? addOn?.price ?? 0;
    return sum + Math.max(0, (addOn?.regularPrice ?? price) - price) * item.qty;
  }, 0);
  return Math.round(saved * 100) / 100;
}

export const extrasTotal = (list) => list.reduce((sum, item) => sum + (item.price ?? ADD_ONS[item.id]?.price ?? 0) * item.qty, 0);

// "Liquid metal $30" / "2 controllers' stick drift $80"
export function extraLine(t, item) {
  const price = item.price ?? ADD_ONS[item.id]?.price ?? 0;
  return t.extras.line(item.id, item.qty, formatPrice(price * item.qty));
}
