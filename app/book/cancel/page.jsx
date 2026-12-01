import CancelBooking from "@/components/booking/CancelBooking";

export const metadata = {
  title: "Your Visit",
  description: "Cancel your We-Fix-Consoles visit.",
  // A private link from the customer's confirmation email: never in search.
  robots: { index: false, follow: false },
};

export default function CancelPage() {
  return <CancelBooking />;
}
