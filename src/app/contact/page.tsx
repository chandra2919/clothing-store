import type { Metadata } from "next";
import Newsletter from "@/components/sections/Newsletter";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kalaashe — customer service, press inquiries, and wholesale.",
};

export default function ContactPage() {
  return (
    <>
      <ContactClient />
      <Newsletter />
    </>
  );
}
