import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Besura Conveyors",
  description: "How Besura Chats handles your information on WhatsApp.",
};

const css = `
.besura-policy { flex: 1; background: #fff; color: #0a1420; font-size: 1.0625rem; line-height: 1.65; }
.besura-policy header { background: #0a1420; color: #fff; font-size: 1.25rem; font-weight: 700; }
.besura-policy header div, .besura-policy main { max-width: 46rem; margin: 0 auto; padding: 1.25rem; }
.besura-policy main { padding-top: 2.5rem; padding-bottom: 4rem; }
.besura-policy h1 { margin: 0; font-size: 2.25rem; font-weight: 700; line-height: 1.15; }
.besura-policy h2 { margin: 2.25rem 0 0.5rem; font-size: 1.375rem; font-weight: 700; line-height: 1.3; }
.besura-policy p { margin: 0 0 1rem; }
.besura-policy .date { margin: 0.5rem 0 1.75rem; }
.besura-policy ul { margin: 0 0 1rem; padding-left: 1.25rem; list-style: disc; }
.besura-policy li { margin-bottom: 0.4rem; }
.besura-policy a { text-decoration: underline; text-underline-offset: 0.2em; }
`;

export default function PrivacyPolicy() {
  return (
    <div className="besura-policy">
      <style>{css}</style>
      <header>
        <div>Besura Conveyors</div>
      </header>
      <main>
        <h1>Privacy Policy</h1>
        <p className="date">Besura Chats. Last updated: 25 December 2026</p>

        <p>Besura Chats is a WhatsApp service run by Besura Conveyors Limited (&quot;Besura&quot;, &quot;we&quot;, &quot;us&quot;). We use it to update customers about their parcels, and to help passengers with tickets, travel times and check-in. This policy explains what information we handle, why, and what choices you have.</p>

        <h2>Information we collect</h2>
        <ul>
          <li>Your name and WhatsApp phone number</li>
          <li>Parcel details, such as the tracking or reference number, delivery location and delivery status</li>
          <li>Travel details, such as your ticket or booking reference, route, travel date and time, and check-in status</li>
          <li>Messages you send to us on WhatsApp, and the updates we send to you</li>
          <li>Basic message information, such as the time a message was sent and whether it was delivered or read</li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To send you updates about your parcel</li>
          <li>To issue or confirm your ticket, tell you about travel times and changes, and manage your check-in</li>
          <li>To answer your questions and resolve delivery or travel problems</li>
          <li>To keep records of our deliveries and trips and meet our legal obligations</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>Who we share it with</h2>
        <ul>
          <li>Meta, which provides the WhatsApp Business Platform that carries our messages. Meta handles information under its own privacy terms.</li>
          <li>Staff and service providers who help us deliver parcels, operate trips or run this service, only as far as they need it</li>
          <li>Authorities, where the law requires it</li>
        </ul>
        <p>Some of these providers may process information outside your country.</p>

        <h2>How long we keep it</h2>
        <p>We keep your information only for as long as we need it to deliver your parcel or provide your trip, handle any questions or disputes, and meet our legal obligations. After that we delete it.</p>

        <h2>How we protect it</h2>
        <p>We take reasonable steps to protect your information from loss, misuse and unauthorised access. No system is completely secure, so we cannot guarantee absolute security.</p>

        <h2>Your choices and rights</h2>
        <p>You can ask us to show you the information we hold about you, correct it, or delete it. You can also ask us to stop sending you WhatsApp messages at any time. Where Kenya&apos;s Data Protection Act, 2019 applies, you may also complain to the Office of the Data Protection Commissioner.</p>

        <h2 id="data-deletion">How to delete your data</h2>
        <p>Email us at <a href="mailto:info@besuraconveyors.com">info@besuraconveyors.com</a> with the subject &quot;Delete my data&quot; and include the phone number you use on WhatsApp. We will check the request is from you, then delete the information we no longer need.</p>
        <p>Deletion is not automatic. We keep the details of a parcel that is still in transit, or a trip that has not finished, until it is completed and any payment, claim or dispute is settled. We also keep records the law requires us to keep, for as long as it requires. We delete the rest and tell you what we kept and why.</p>

        <h2>Changes to this policy</h2>
        <p>If we change this policy, we will post the new version on this page and update the date at the top.</p>

        <h2>Contact us</h2>
        <p>Besura Conveyors Limited<br />Email: <a href="mailto:info@besuraconveyors.com">info@besuraconveyors.com</a></p>
      </main>
    </div>
  );
}