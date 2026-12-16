import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of Service" };

// Carried over word for word from the old WordPress terms page.
const terms = [
  "Product(s) purchased cannot be redistributed at any time.",
  "Product(s) cannot be resold.",
  "The product(s) may not be edited at any time after the revision period. If you feel a revision or edit is necessary after this time please contact our support team.",
  "The product(s) have a no refund policy. Questions may be asked before buying.",
  "All product questions must be brought to the Design Team's attention.",
  "The product(s) can only be used by the Signing Parties' Community. The signing Party has the right to change the community where the product(s) is used but it must be used in ONLY 1 community at any time and prior notice of community change must be provided to us.",
  "Support on the product(s) is not obligated by the Meltz & Webber Designs Team (when no subscription is active), but support can be provided where possible. Support will only be provided if you have a customer role & channel in the Meltz & Webber Designs Discord.",
  "Do not be involved with leaking. If caught leaking anybody involved will be banned from The Discord Designs Union and customers will get their products disabled. (This includes leaking discords or on leaking websites.)",
  "Customers who use an edited version of a product without permission will receive punishment. (License removal, Disabling products, and user account)",
  "Viewing the requirements and documentation before buying a product is required.",
];

export default function Terms() {
  return (
    <main className="container-x max-w-3xl py-20">
      <Link href="/" className="text-sm text-mist hover:text-white">← Back to nikowebber.com</Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white">Terms of Service</h1>
      <p className="mt-6 text-mist">By purchasing and/or using nikowebber.com you agree to the following:</p>
      <ol className="mt-6 list-decimal space-y-4 pl-6 leading-relaxed text-white/85 marker:text-mist">
        {terms.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
    </main>
  );
}
