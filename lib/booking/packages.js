// The HDMI packages offered on a PS5 ("Pick your package" on the booking page),
// cheapest first. Each one is its own bookable service in the Kpital OS booking
// API (backend src/booking/catalog.js). Prices come from the site's price list.
// `separately` is what the same work costs booked piece by piece, so the page
// can show what the package saves: liquid metal is usually $99.99 on its own
// (see ADD_ONS), and a deep clean with liquid metal is its own $99.99 repair.
import { ADD_ONS, extrasSavings, listPrice } from "./addOns";

const PS5S = ["ps5", "ps5_slim", "ps5_pro"];
// The problems picked on the list that open the packages.
const HDMI_PROBLEMS = ["hdmi", "hdmi_liquid_metal"];
const cents = (value) => Math.round(value * 100) / 100;

const hdmi = listPrice("hdmi-port");
export const PACKAGES = [
  { id: "hdmi", price: hdmi, separately: null },
  { id: "hdmi_liquid_metal", price: listPrice("hdmi-liquid-metal"), separately: cents(hdmi + ADD_ONS.liquid_metal.regularPrice), recommended: true },
  { id: "hdmi_deep_clean_liquid_metal", price: listPrice("hdmi-deep-clean-liquid-metal"), separately: cents(hdmi + listPrice("deep-clean-liquid-metal")) },
];

export const PACKAGE_IDS = PACKAGES.map((item) => item.id);

// Whether this problem on this console picks a package (HDMI on a PS5).
export const packagesOffered = (service, deviceId) => HDMI_PROBLEMS.includes(service) && PS5S.includes(deviceId);

// What a package saves against booking its parts on their own (0 for none).
export const packageSaving = (item) => (item.separately > item.price ? cents(item.separately - item.price) : 0);

// What the whole visit saves: the package booked (if it is one) plus the extras.
export function visitSavings(service, extras) {
  const item = PACKAGES.find((entry) => entry.id === service);
  return cents((item ? packageSaving(item) : 0) + extrasSavings(extras || []));
}
