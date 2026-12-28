export const revalidate = 86400;
import type { Metadata } from 'next';
import { PolicyPage, type PolicySection } from '../../components/PolicyPage';

export const metadata: Metadata = {
  title: "Terms & Conditions | Sai Satguru Textile",
  description: "Terms for buying wholesale textiles from Sai Satguru Textile, Surat.",
  alternates: { canonical: '/terms-and-condition' },
};

const sections: PolicySection[] = [
  {
    title: "Wholesale Business",
    points: [
      "We sell textiles wholesale. Products are meant for retailers, boutiques, resellers and other bulk buyers.",
      "You must give a correct name, mobile number and delivery address. You are responsible for activity under your account.",
    ],
  },
  {
    title: "Enquiries and Orders",
    points: [
      "Some products are available by enquiry only. Others can be ordered online, sometimes for a limited period.",
      "An enquiry is not an order. An order is confirmed only after we accept it and receive payment.",
      "Online products have a minimum order quantity and depend on available stock. If we cannot supply a paid order, we will return the amount paid for the items not supplied.",
      "All sales are final, with no refunds. See our Refunds & Cancellation policy.",
    ],
  },
  {
    title: "Prices and Payment",
    points: [
      "Prices are in Indian Rupees. Amounts shown in other currencies are estimates only.",
      "Prices and availability may change. The price confirmed for your order is the price you pay.",
      "No GST is added at checkout. A GSTIN is optional. Shipping is charged separately unless stated otherwise.",
      "Online payments are processed by a third-party payment gateway. We do not store your card, UPI PIN or banking passwords.",
    ],
  },
  {
    title: "Product Information",
    points: [
      "Colours may look slightly different because of photography and screen settings.",
      "Small variations in weave, print and finish are normal in textiles and are not defects.",
    ],
  },
  {
    title: "Intellectual Property",
    points: [
      "Images, logos and descriptions belong to Sai Satguru Textile or its manufacturing partners. Do not reuse them without permission.",
    ],
  },
  {
    title: "Liability and Disputes",
    points: [
      "To the extent allowed by law, our liability for an order is limited to the amount you paid for it.",
      "Indian law applies. Courts in Surat, Gujarat have jurisdiction.",
    ],
  },
  {
    title: "Changes",
    points: [
      "We may update these terms. The version on this page on the day you order applies to that order.",
    ],
  },
];

export default function Page() {
  return <PolicyPage title="Terms & Conditions" updated="28 December 2026" intro="These terms apply when you use saisatgurutextile.com, send an enquiry or place an order with Sai Satguru Textile, Surat." sections={sections} />;
}
