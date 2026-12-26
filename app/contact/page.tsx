import type { Metadata } from "next";
import { OfficeContactForm } from "@/components/OfficeContactForm";

export const metadata: Metadata = {
  title: "Contact Office",
  description:
    "Direct correspondence with the Office of the Principal, Dr. Rajeshwar Deshmukh, including office hours and Pune campus address.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F4F1EA] pt-[calc(var(--nav-h)+0.5rem)] md:pt-[calc(var(--nav-h)+1rem)]">
      <OfficeContactForm />
    </div>
  );
}
