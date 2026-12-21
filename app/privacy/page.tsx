import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

/* Privacy policy for the Trawos website, web portal and phone app (also the link given to Google Play).
   Plain-English and kept to what the product actually does; review it with whoever handles legal before relying
   on it. */

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Trawos collects, uses and protects personal data in its attendance website and phone app.",
};

const CONTACT = "dev.a2m8ai@gmail.com";
// Change this whenever the policy text changes (the "Changes to this policy" section points to it).
const UPDATED = "21 December 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        Trawos (Track Work Status) is an employee attendance product made by A2M8AI Solutions LLP. It includes this website, the
        Trawos web portal and the Trawos phone app. Organisations (your employer) use Trawos to record when their
        staff start and finish work. Your employer decides how Trawos is used for their team; we run the service on
        their behalf.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <ul>
        <li>
          <strong>Account details:</strong> your name, employee ID, organisation code, role, and your email address,
          date of birth, department and job title if your employer adds them. Your PIN and passwords are stored only in scrambled (hashed) form.
        </li>
        <li>
          <strong>Photos:</strong> a photo taken when you check in or out, used as proof of presence and, where your
          employer turns it on, to check that the face matches your registered face.
        </li>
        <li>
          <strong>Face template:</strong> when face check is set up, your enrollment photo is turned into a face
          template (a set of numbers that describes your face). We store only this template, and use it only to
          confirm it is really you at check-in. It cannot be turned back into your photo.
        </li>
        <li>
          <strong>Location:</strong> your location when you check in or out, to confirm you are inside your work
          area. While you are checked in, the app also records your location in the background, including when the
          app is closed. Background tracking stops when you check out.
        </li>
        <li>
          <strong>Attendance records:</strong> check-in and check-out times, breaks, permission, leave, meeting,
          overtime and manual entry requests, and notes you add to them.
        </li>
        <li>
          <strong>Device details:</strong> a device ID used to link your account to one registered phone, the phone
          model, and a notification token so we can send you alerts.
        </li>
        <li>
          <strong>Website visitors and demo requests:</strong> what you type into our forms (such as name, work email,
          company and team size) and basic technical logs our hosting providers keep for security.
        </li>
      </ul>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it",
    body: (
      <ul>
        <li>To record attendance and working hours, and show them to you and your employer&apos;s admins.</li>
        <li>To confirm that check-ins are genuine: right person, right place, right phone.</li>
        <li>To send notifications about your requests, approvals and reminders.</li>
        <li>To keep the service secure, fix problems and prevent misuse.</li>
        <li>To reply to demo requests and support messages.</li>
      </ul>
    ),
  },
  {
    id: "what-we-dont",
    title: "What we don't do",
    body: (
      <ul>
        <li>We do not sell your personal data.</li>
        <li>We do not use it for advertising, and the app shows no ads.</li>
        <li>We do not track your location when you are not checked in.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who can see it",
    body: (
      <>
        <p>
          <strong>Your employer:</strong> admins of your organisation can see your attendance records, check-in
          photos and the locations recorded while you are checked in.
        </p>
        <p>
          <strong>Service providers:</strong> these companies process data only to run Trawos for us:
        </p>
        <ul>
          <li>Supabase: our database.</li>
          <li>Our hosting provider: runs the website, web portal and servers.</li>
          <li>Expo and Google Firebase: deliver push notifications to your phone.</li>
          <li>Resend: sends emails such as password resets.</li>
          <li>OpenStreetMap: shows maps and turns locations into addresses.</li>
          <li>OpenRouteService: works out travel distance between places.</li>
          <li>Tailscale: a private, encrypted link between our servers, including our face check server.</li>
        </ul>
        <p>
          <strong>The law:</strong> we may share data if a valid legal request requires it.
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "Phone permissions",
    body: (
      <ul>
        <li>
          <strong>Location (including background):</strong> to check you are at work when you check in, and to record
          your location from check-in until check-out, even when the app is closed or the screen is off. Tracking
          stops as soon as you check out, and the app never tracks you outside working hours.
        </li>
        <li>
          <strong>Camera:</strong> to take the check-in photo.
        </li>
        <li>
          <strong>Notifications:</strong> to tell you about approvals and reminders.
        </li>
        <li>
          <strong>Biometrics (fingerprint or face unlock):</strong> optional, to open the app quickly. This happens on
          your phone and we never receive your fingerprint or face unlock data.
        </li>
      </ul>
    ),
  },
  {
    id: "security-retention",
    title: "Security and how long we keep it",
    body: (
      <>
        <p>
          Data is sent over encrypted connections (HTTPS) and access is limited to the people who need it.
        </p>
        <ul>
          <li>
            <strong>Check-in, check-out and field visit photos:</strong> deleted automatically after 45 days, or after
            the period your employer chooses.
          </li>
          <li>
            <strong>Location history, attendance records and your face template:</strong> kept while you are on your
            employer&apos;s team.
          </li>
          <li>
            <strong>When your employer removes you:</strong> your account, location history, photos and face template
            are permanently deleted 7 days later. Your employer keeps a summary of your attendance, leave and
            reimbursement records (no photos or locations) for their payroll and legal records.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: (
      <p>
        You can ask to see, correct or delete your personal data. Your employer manages your account, so changes and
        deletion are done by your company admin: ask them to remove your account, and your data is deleted as
        described above. If you cannot reach your admin, email us at <a href={`mailto:${CONTACT}`}>{CONTACT}</a> with
        your name, employee ID and company, and we will pass your request to them and confirm when it is done. You can
        turn off location or camera access in your phone settings at any time, but checking in will not work without
        them.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Trawos is a workplace tool for adults. It is not meant for anyone under 18.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change this policy, we will update the date at the bottom of this page. For important changes we will also
        tell you in the app.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about privacy? Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" sections={SECTIONS} updated={UPDATED} />;
}
