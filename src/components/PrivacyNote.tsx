import { profile } from "@/data/site";

export default function PrivacyNote() {
  return (
    <details className="mt-4 max-w-2xl text-sm leading-relaxed">
      <summary className="cursor-pointer py-3 font-medium underline underline-offset-4">
        Privacy and enquiries
      </summary>
      <p>
        Vercel hosts this site and receives request details such as your IP address.
        This site doesn’t use Google Analytics.
      </p>
      <p className="mt-3">
        I don’t receive your draft while you type. Copying puts it on your
        clipboard. Opening Gmail or your email app fills in my address, not
        your message. Your email provider handles what you paste there.
        I use messages you send to discuss your project.
      </p>
      <p className="mt-3">
        For privacy questions or to ask me to delete an enquiry, email{" "}
        <a className="underline [overflow-wrap:anywhere]" href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
    </details>
  );
}
