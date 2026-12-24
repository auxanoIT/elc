import ThankYouClient from "./thank-you-client";
import "../contact.css";

export const metadata = {
  title: "Brief received",
  description:
    "Thank you for contacting Nobizara. Your project brief has been received for senior review.",
  alternates: { canonical: "/contact/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
