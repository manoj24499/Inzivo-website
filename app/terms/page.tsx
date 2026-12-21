import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

/* Terms of service for the Trawos website, web portal and phone app (also the link given to Google Play).
   Plain-English and kept to how the product actually works; review it with whoever handles legal before relying
   on it. */

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The rules for using the Trawos attendance website, web portal and phone app.",
};

const CONTACT = "dev.a2m8ai@gmail.com";
// Change this whenever the terms change (the "Changes to these terms" section points to it).
const UPDATED = "21 December 2026";
// Fill in after legal review; the court sentence stays hidden while it is empty.
const COURT_CITY = ""; // e.g. "Chennai, Tamil Nadu" (confirm with a lawyer first)

const SECTIONS: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms cover your use of Trawos (Track Work Status): this website, the Trawos web portal and the
          Trawos phone app. Trawos is developed and operated by A2M8AI Solutions LLP (&quot;we&quot;, &quot;us&quot;), a
          limited liability partnership registered in India.
        </p>
        <p>
          By using Trawos you agree to these terms. If you do not agree, please do not use it.
        </p>
      </>
    ),
  },
  {
    id: "who-can-use",
    title: "Who can use Trawos",
    body: (
      <ul>
        <li>
          Trawos is a workplace tool. Organisations (employers) sign up and add their staff. You can only use the
          portal or phone app if your employer has given you an account.
        </li>
        <li>You must be 18 or older.</li>
        <li>
          If you sign up on behalf of an organisation, you confirm you are allowed to accept these terms for it.
        </li>
      </ul>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <ul>
        <li>Keep your PIN and password private. Do not share your account or let anyone check in for you.</li>
        <li>
          Depending on how your organisation sets up Trawos, you may check in from the phone app, the web portal or a
          shared kiosk. In the phone app, your account is linked to one registered phone. Your admin manages
          registered devices and access, so ask them if you change phones.
        </li>
        <li>
          Your employer manages your account and can change, pause or remove it. Ask your admin if you need a change.
        </li>
        <li>Tell your admin or us straight away if you think someone else has used your account.</li>
      </ul>
    ),
  },
  {
    id: "fair-use",
    title: "Fair use",
    body: (
      <>
        <p>When using Trawos, you agree not to:</p>
        <ul>
          <li>fake your location, photo or check-in, or check in for someone else;</li>
          <li>try to get into accounts or data that are not yours;</li>
          <li>copy, take apart or interfere with the app, website or servers;</li>
          <li>use Trawos for anything illegal, or to harm or harass anyone.</li>
        </ul>
        <p>We or your employer may suspend an account that breaks these rules.</p>
      </>
    ),
  },
  {
    id: "employers",
    title: "For employers",
    body: (
      <ul>
        <li>
          You decide how Trawos is used for your team. You are responsible for telling your staff about it, including
          attendance recording, check-in photos, face verification and location tracking.
        </li>
        <li>
          You must have a valid legal reason, and give any notices and get any permissions the law requires, before
          collecting or using your staff&apos;s information. You must follow the employment and privacy laws that
          apply to you.
        </li>
        <li>
          Keep the information you add (names, employee IDs, work locations) accurate, and remove people who leave.
        </li>
        <li>Plans, prices and payment terms are as agreed when you sign up or in your order.</li>
      </ul>
    ),
  },
  {
    id: "data",
    title: "Your data",
    body: (
      <p>
        Your organisation keeps its rights in the information it adds to Trawos. A2M8AI Solutions LLP uses this
        information only to provide, maintain, secure and support Trawos, as described in our{" "}
        <a href="/privacy">privacy policy</a> and any agreement with your organisation. The privacy policy also
        explains what we collect, how long we keep it and how it is deleted.
      </p>
    ),
  },
  {
    id: "ownership",
    title: "Who owns Trawos",
    body: (
      <p>
        The Trawos name, logo, apps, website and software belong to A2M8AI Solutions LLP. We give you permission to use
        them only to use Trawos as intended. These terms do not give you any other rights to them.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and changes",
    body: (
      <ul>
        <li>
          We work to keep Trawos running, but it may sometimes be unavailable, for example during maintenance or if
          your phone has no internet. If your organisation turns on offline check-in, check-ins made without internet
          are saved on your phone and sent when you are back online.
        </li>
        <li>We may improve, change or remove features over time.</li>
        <li>
          GPS location, internet connection and face verification can be affected by your phone&apos;s hardware, its
          permissions and settings, your surroundings and signal. We cannot guarantee that every location or
          verification result will be accurate in every situation. Your admin can correct records when needed.
        </li>
      </ul>
    ),
  },
  {
    id: "liability",
    title: "Limits of our responsibility",
    body: (
      <>
        <p>
          Trawos is provided &quot;as is&quot;. As far as the law allows, we are not responsible for indirect losses,
          such as lost profits or lost data, or for problems caused by your phone, your internet connection or how
          your employer uses Trawos.
        </p>
        <p>
          Nothing in these terms excludes or limits any liability or rights that cannot legally be excluded or limited
          under applicable law.
        </p>
      </>
    ),
  },
  {
    id: "ending",
    title: "Ending use",
    body: (
      <p>
        You can stop using Trawos at any time. Your employer can remove your account, and an organisation can close its
        Trawos account. We may suspend or close accounts that break these terms. When an employee account is removed or an
        organisation closes its Trawos account, personal information is deleted or anonymised as described in our{" "}
        <a href="/privacy#security-retention">privacy policy</a>, except where we must keep some of it for legal,
        security or contract reasons.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India.
        {COURT_CITY && (
          <>
            {" "}
            Subject to applicable law, disputes arising from these terms will be handled by the competent courts at{" "}
            {COURT_CITY}, India.
          </>
        )}
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        If we change these terms, we will update the date at the bottom of this page. For important changes we will
        also tell you in the app. Using Trawos after a change means you accept the new terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about these terms? Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service" sections={SECTIONS} updated={UPDATED} />;
}
