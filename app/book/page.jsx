import BookingFlow from "@/components/booking/BookingFlow";

// Only the live build (booking API, not the beta) lets search engines in.
const LIVE = Boolean(process.env.NEXT_PUBLIC_BOOKING_API) && process.env.NEXT_PUBLIC_BOOKING_BETA !== "1";

export const metadata = {
  title: "Book a Visit",
  description: "Book a mobile console repair visit in Houston. Pick a time and we come to your door.",
  robots: LIVE ? undefined : { index: false, follow: false },
};

export default function BookPage() {
  return <BookingFlow />;
}
