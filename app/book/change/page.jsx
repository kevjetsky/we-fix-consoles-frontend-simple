import ChangeBooking from "@/components/booking/ChangeBooking";

export const metadata = {
  title: "Change Your Time",
  description: "Move your We-Fix-Consoles visit to another time.",
  // A private link from the customer's confirmation email: never in search.
  robots: { index: false, follow: false },
};

export default function ChangePage() {
  return <ChangeBooking />;
}
