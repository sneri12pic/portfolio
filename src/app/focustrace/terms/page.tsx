import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalContact,
  LegalList,
  LegalPageLayout,
  LegalSection,
  legalLink
} from "@/components/LegalPageLayout";

const description =
  "Terms of Use for the Android app FocusTrace: using the app, limits and blocking, price and future paid features.";

export const metadata: Metadata = {
  title: "FocusTrace | Terms of Use",
  description,
  alternates: { canonical: "/focustrace/terms" },
  openGraph: { title: "FocusTrace | Terms of Use", description, url: "/focustrace/terms" }
};

export default function FocusTraceTermsPage() {
  return (
    <LegalPageLayout title="Terms of Use">
      <p>
        These terms are between you and Stepan Demianenko (YpoDev), who makes the Android app
        FocusTrace. By using FocusTrace, you agree to them. If you do not agree, please uninstall the
        app.
      </p>

      <LegalSection title="What FocusTrace does">
        <p>
          FocusTrace shows your screen time and helps you limit it. It works on your phone, without
          an account. The{" "}
          <Link className={legalLink} href="/focustrace/privacy">
            Privacy Policy
          </Link>{" "}
          explains what it stores.
        </p>
      </LegalSection>

      <LegalSection title="Using the app">
        <LegalList>
          <li>You may use FocusTrace for yourself, on devices you own or are allowed to manage.</li>
          <li>Do not use it to monitor another person without their knowledge and consent.</li>
          <li>FocusTrace is not directed at children under 13.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Limits and blocking">
        <LegalList>
          <li>You choose what is blocked and how hard it is to unblock.</li>
          <li>
            <strong>Hard rules have no emergency unblock.</strong> While a Hard rule is blocking, you
            cannot unblock, edit or remove it until the block ends. If it is set to Always, you can
            change it 24 hours after you ask. Choose Hard only for apps you can do without, and do
            not block apps you may need in an emergency.
          </li>
          <li>
            You can still stop all blocking at any time: turn off FocusTrace’s permissions in
            Android’s settings, uninstall it, or use “Delete local data” in Settings, which removes
            every rule together with your history.
          </li>
          <li>
            Blocking helps with self-control. It is not a security or parental control feature. It can
            stop working if a permission is off, if Android stops the app, or if another app changes.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Accessibility service">
        <p>
          Blocking Reels or Shorts and counting short videos need Android’s Accessibility service. It
          is optional: FocusTrace asks you to agree first, and it runs only if you turn it on in
          Android’s settings. You can turn it off there at any time.
        </p>
      </LegalSection>

      <LegalSection title="Accuracy">
        <p>
          Screen time and video counts are based on what Android reports and on how you scroll. They
          are estimates and can be wrong. FocusTrace does not give medical or mental health advice.
        </p>
      </LegalSection>

      <LegalSection title="Price and future paid features">
        <p>
          FocusTrace is currently free. We may introduce optional paid features or subscriptions in
          the future.
        </p>
        <LegalList>
          <li>
            The price, how and when a subscription renews, and how to cancel it will be shown before
            you buy.
          </li>
          <li>You will never be automatically enrolled in a paid subscription.</li>
          <li>
            We do not promise that every feature that is free today will stay free. A feature may
            change, become paid or be removed.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Ownership">
        <LegalList>
          <li>
            The FocusTrace app, name, logo and design belong to Stepan Demianenko, except for parts
            that belong to others. You may use the app under these terms, but this does not transfer
            ownership to you.
          </li>
          <li>
            Open-source software and other third-party material in the app stay under their own
            licences, and nothing in these terms limits the rights those licences give you.
          </li>
          <li>
            Your notes, check-ins, usage history and exported files are yours. We claim no rights to
            them.
          </li>
          <li>
            Instagram, YouTube, TikTok, Android and the names and icons of other apps belong to their
            owners. FocusTrace is not connected to or endorsed by them.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Our responsibility">
        <p>
          FocusTrace is provided as it is. We try to keep it working, but cannot promise that it is
          always available or free of errors. As far as the law allows, we are not liable for loss
          caused by a blocked app, a limit that did not work or a wrong figure.
        </p>
        <p>
          Nothing in these terms limits the rights the law gives you as a consumer, or liability that
          cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          New versions of these terms are published on this page with a new date, and we mention
          important changes in the app’s update notes. Changes do not apply to the past, and a change
          can never start a payment without your agreement. If you do not agree with a change, you can
          stop using the app.
        </p>
      </LegalSection>

      <LegalContact />
    </LegalPageLayout>
  );
}
