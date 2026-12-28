export const revalidate = 86400;
import type { Metadata } from 'next';
import { PolicyPage, type PolicySection } from '../../components/PolicyPage';

export const metadata: Metadata = {
  title: "Shipping Policy | Sai Satguru Textile",
  description: "Dispatch, delivery and shipping charges for Sai Satguru Textile orders.",
  alternates: { canonical: '/shipping-policy' },
};

const sections: PolicySection[] = [
  {
    title: "Dispatch",
    points: [
      "Orders are normally dispatched within 2 to 5 working days after payment is confirmed. We will tell you if an order needs longer.",
    ],
  },
  {
    title: "Delivery Time",
    points: [
      "Delivery within India usually takes 3 to 10 working days after dispatch. International delivery depends on the destination and customs.",
      "These are estimates. Weather, strikes, holidays or courier delays can affect them.",
    ],
  },
  {
    title: "Shipping Charges",
    points: [
      "Shipping depends on weight, size and destination. It is shown or confirmed to you before you pay.",
      "International buyers pay any import duties or taxes charged in their country.",
    ],
  },
  {
    title: "Address and Damage",
    points: [
      "Please check your delivery address carefully. Extra charges caused by a wrong address are payable by the buyer.",
      "If a parcel arrives damaged, record a video while opening it and tell us within 48 hours.",
    ],
  },
];

export default function Page() {
  return <PolicyPage title="Shipping Policy" updated="28 December 2026" intro="We dispatch from Surat, Gujarat, to buyers in India and abroad." sections={sections} />;
}
