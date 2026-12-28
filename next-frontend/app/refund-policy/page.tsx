export const revalidate = 86400;
import type { Metadata } from 'next';
import { PolicyPage, type PolicySection } from '../../components/PolicyPage';

export const metadata: Metadata = {
  title: "Refunds & Cancellation | Sai Satguru Textile",
  description: "No-refund, cancellation and replacement policy for Sai Satguru Textile wholesale orders.",
  alternates: { canonical: '/refund-policy' },
};

const sections: PolicySection[] = [
  {
    title: "No Refunds",
    points: [
      "All sales are final. We do not offer refunds, returns or exchanges for change of mind, unsold stock or ordering mistakes.",
      "Small differences in colour, weave, print or finish are normal in textiles and are not defects.",
      "Please check the product, quantity, colour, size and address before you pay.",
    ],
  },
  {
    title: "Cancellation",
    points: [
      "A confirmed and paid order cannot be cancelled by the buyer.",
      "If we cannot supply a paid order, for example because stock is unavailable, we will return the amount paid for the items not supplied, within 7 working days.",
    ],
  },
  {
    title: "Damaged or Wrong Items",
    points: [
      "We check goods before dispatch. If you receive a damaged, defective or wrong item, we will replace it.",
      "Report it within 48 hours of delivery with photos and an unboxing video.",
      "Items must be unused, unwashed, unaltered and in their original packing with tags.",
    ],
  },
];

export default function Page() {
  return <PolicyPage title="Refunds & Cancellation" updated="28 December 2026" intro="We do not offer refunds. Please read how cancellation and damaged or wrong items are handled." sections={sections} />;
}
