import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NexaGen Solutions collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" image="/images/photos/privacy-laptop-lock.jpg" updated="December 2026">

              <h2>1. Introduction</h2>
              <p>
                NexaGen Solutions Limited (&quot;we,&quot; &quot;our,&quot; or &quot;the Company&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services. By using our website, you consent to the data practices described in this policy.
              </p>
              <h2>2. Information We Collect</h2>
              <p>We may collect the following categories of information:</p>
              <ul>
                <li><strong>Contact Information:</strong> Name, email address, phone number, and company name provided through contact forms or demo booking requests.</li>
                <li><strong>Business Information:</strong> Information about your organization, industry, and ERP requirements shared during consultations or audits.</li>
                <li><strong>Communications:</strong> Records of emails, calls, or messages exchanged as part of service delivery.</li>
              </ul>
              <h2>3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Respond to inquiries, demo requests, and audit submissions</li>
                <li>Deliver and improve our ERPNext implementation and support services</li>
                <li>Send service-related communications and project updates</li>
                <li>Analyze website usage to improve user experience</li>
                <li>Comply with applicable legal and regulatory obligations in Kenya</li>
              </ul>
              <h2>4. Data Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website or delivering services (such as cloud hosting or email platforms), subject to confidentiality agreements. We may also disclose information when required by Kenyan law, court order, or to protect the rights and safety of our company or clients.
              </p>
              <h2>5. Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These include encrypted data transmission (HTTPS), access controls, and regular security reviews. While we take reasonable precautions, no method of transmission over the internet is 100% secure.
              </p>
              <h2>6. Data Retention</h2>
              <p>
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Contact and project information is typically retained for the duration of the business relationship plus a period of seven (7) years for legal and accounting purposes.
              </p>
              <h2>7. Your Rights</h2>
              <p>Under the Kenya Data Protection Act, 2019, you have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate or incomplete data</li>
                <li>Request erasure of your data where legally permissible</li>
                <li>Object to or restrict how we process your data</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:info@nexagensolutions.com">
                  info@nexagensolutions.com
                </a>.
              </p>
              <h2>8. Cookies</h2>
              <p>
                We don&apos;t use tracking or advertising cookies. The only third-party service that may set cookies is Google Maps on our Contact page, and it loads only with your consent or when you choose to show the map. See our <Link href="/cookie-policy">Cookie Policy</Link> for details, and use <strong>Cookie settings</strong> at the bottom of any page to change your choice.
              </p>
              <h2>9. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated effective date. Continued use of our website after changes constitutes acceptance of the updated policy.
              </p>
              <h2>10. Contact Us</h2>
              <p>
                If you have questions or concerns about this Privacy Policy, please contact us:
              </p>
                <p>NexaGen Solutions Limited</p>
                <p>Riverside Drive, Kofisi, Nairobi, Kenya</p>
                <p>
                  Email:{" "}
                  <a href="mailto:info@nexagensolutions.com">
                    info@nexagensolutions.com
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a href="tel:+254758269725">
                    +254 758 269 725
                  </a>
                </p>
            <Link
              href="/"
            >
              Back to Home
            </Link>
            <Link
              href="/terms-and-conditions"
            >
              Terms &amp; Conditions
            </Link>
          
    </LegalPage>
  );
}
