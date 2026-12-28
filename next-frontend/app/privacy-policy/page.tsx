export const revalidate = 86400;
import type { Metadata } from 'next';
import { PolicyPage, type PolicySection } from '../../components/PolicyPage';

export const metadata: Metadata = {
  title: "Privacy Policy | Sai Satguru Textile",
  description: "How Sai Satguru Textile collects and uses your information.",
  alternates: { canonical: '/privacy-policy' },
};

const sections: PolicySection[] = [
  {
    title: "Information You Give Us",
    points: [
      "Enquiries: your name, mobile number, email address and message.",
      "When online ordering is available: your Google account name and email, mobile number, delivery address, order details and optional GSTIN.",
    ],
  },
  {
    title: "Information Collected Automatically",
    points: [
      "We count daily visitors using a one-way scrambled code made from your IP address, browser details and the date.",
      "We use Google Analytics, which uses cookies to show us how the website is used.",
      "Your browser stores your currency choice and whether you have seen our opening screen.",
    ],
  },
  {
    title: "How We Use It",
    points: [
      "To reply to enquiries, process and deliver orders, take payments, prevent misuse, keep records required by law and improve the website.",
      "We may contact you by phone, WhatsApp or email about your enquiry or order.",
    ],
  },
  {
    title: "Who We Share It With",
    points: [
      "Service providers that run our website and business, including hosting and database providers, image delivery, Google (sign-in and analytics), the payment gateway and courier partners.",
      "Government or law-enforcement authorities when the law requires it.",
      "We do not sell your personal information.",
    ],
  },
  {
    title: "Keeping and Protecting It",
    points: [
      "We keep information only as long as needed for the purposes above or as required by law.",
      "We use reasonable safeguards, but no online service can be completely secure.",
    ],
  },
  {
    title: "Your Choices",
    points: [
      "You can ask to see, correct or delete your information by emailing or calling us. We may need to keep order and payment records required by law.",
      "You can block cookies in your browser settings.",
      "For any privacy complaint, contact us using the details below.",
    ],
  },
];

export default function Page() {
  return <PolicyPage title="Privacy Policy" updated="28 December 2026" intro="This page explains what information we collect, why we collect it and what you can ask us to do with it." sections={sections} />;
}
