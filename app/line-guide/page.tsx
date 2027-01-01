import type { Metadata } from "next";
import { redirect } from "next/navigation";

const contactUrl = "/contact/";

export const metadata: Metadata = {
  title: "聯絡我們｜艾飛樂",
  alternates: { canonical: contactUrl },
  robots: { index: false, follow: true },
};

// Retain the legacy path so published links still reach the official contact.
export default function LineGuidePage() {
  redirect(contactUrl);
}
