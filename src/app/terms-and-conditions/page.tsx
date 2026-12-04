import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing the use of NexaGen Solutions services and website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" image="/images/photos/contract-signing.jpg" updated="July 2026">

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the NexaGen Solutions Limited website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or engage our services. These terms apply to all visitors, clients, and others who access or use our services.
              </p>
              <h2>2. Services</h2>
              <p>
                NexaGen Solutions Limited provides ERPNext implementation, customization, integration, training, and ongoing support services. The specific scope, deliverables, timelines, and fees for any engagement are defined in a separately executed Statement of Work (SOW) or Service Agreement. These Terms and Conditions apply alongside any such agreements.
              </p>
              <h2>3. Intellectual Property</h2>
              <p>
                All content on this website — including text, graphics, logos, and design — is the property of NexaGen Solutions Limited and is protected under applicable Kenyan intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written consent.
              </p>
              <p>
                ERPNext is an open-source platform developed by Frappe Technologies. Our implementation work, custom modules, and proprietary configurations developed for clients remain subject to the terms agreed in the individual service contracts.
              </p>
              <h2>4. Client Obligations</h2>
              <p>As a client engaging our services, you agree to:</p>
              <ul>
                <li>Provide accurate and complete information necessary for service delivery</li>
                <li>Make timely decisions and assign an accountable project lead from your organization</li>
                <li>Ensure adequate participation from key users during discovery, testing, and training</li>
                <li>Settle invoices within the agreed payment terms</li>
                <li>Maintain regular backups of your data, which remains your sole responsibility</li>
              </ul>
              <h2>5. Payment Terms</h2>
              <p>
                Fees for services are as agreed in the individual service contract or SOW. Unless otherwise specified, invoices are due within thirty (30) days of issue. Late payments may attract interest at the rate specified in the service contract. We reserve the right to suspend services for accounts with overdue balances until settlement is made.
              </p>
              <h2>6. Confidentiality</h2>
              <p>
                Both parties agree to keep confidential any proprietary business information, trade secrets, or sensitive data shared during the engagement. This obligation survives the termination of the service relationship for a period of three (3) years. We will not disclose your business information to third parties without your express consent, except as required by law.
              </p>
              <h2>7. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by Kenyan law, NexaGen Solutions Limited shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of our services or website. Our total aggregate liability for any claim shall not exceed the total fees paid by you for the specific service giving rise to the claim in the three (3) months preceding the claim.
              </p>
              <h2>8. Website Disclaimer</h2>
              <p>
                The information on this website is provided for general informational purposes only. While we strive to keep it accurate and current, we make no warranties, expressed or implied, about the completeness, accuracy, or fitness for a particular purpose of the content. Use of the website is at your own risk.
              </p>
              <h2>9. Termination</h2>
              <p>
                Either party may terminate a service engagement in accordance with the terms specified in the applicable service contract. Upon termination, all outstanding fees become immediately due, and each party shall return or destroy the other party&apos;s confidential information as directed.
              </p>
              <h2>10. Governing Law</h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of the Republic of Kenya. Any disputes arising shall be subject to the exclusive jurisdiction of the Kenyan courts, unless the parties agree to an alternative dispute resolution mechanism.
              </p>
              <h2>11. Changes to These Terms</h2>
              <p>
                We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated date. Continued use of our website or services after changes constitutes acceptance of the revised terms.
              </p>
              <h2>12. Contact Us</h2>
              <p>
                For questions about these Terms and Conditions, please reach out to us:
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
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
          
    </LegalPage>
  );
}
