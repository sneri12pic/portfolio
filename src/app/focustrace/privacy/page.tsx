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
  "Privacy Policy for the Android app FocusTrace: what it stores on your phone, what Android may back up, and how to delete it.";

export const metadata: Metadata = {
  title: "FocusTrace | Privacy Policy",
  description,
  alternates: { canonical: "/focustrace/privacy" },
  openGraph: { title: "FocusTrace | Privacy Policy", description, url: "/focustrace/privacy" }
};

export default function FocusTracePrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy">
      <p>
        This policy covers the Android app FocusTrace by Stepan Demianenko (YpoDev). The rules for
        using the app are in the{" "}
        <Link className={legalLink} href="/focustrace/terms">
          Terms of Use
        </Link>
        .
      </p>
      <p>
        FocusTrace is a screen-time app that works on your phone. It has no account, no cloud
        service, no ads and no analytics, and it sends nothing to us. Your data leaves your phone
        only if you export it, if Android backs it up or moves it to a new phone, or if you write to
        us, as described below.
      </p>

      <LegalSection title="What FocusTrace uses and stores on your phone">
        <LegalList>
          <li>
            <strong>App usage:</strong> which apps you used, when, for how long and how often, from
            Android’s usage statistics. FocusTrace also reads the daily and monthly totals Android
            still keeps, including from before you installed it.
          </li>
          <li>
            <strong>Installed apps:</strong> the names and icons of apps that can be opened, so you
            can recognise and choose them.
          </li>
          <li>
            <strong>Your choices:</strong> limits, schedules, routines, preferred usage times,
            categories, excluded apps, reminders, breaks, theme, language and other settings.
          </li>
          <li>
            <strong>Blocked attempts:</strong> which app, Reels or Shorts was blocked, when and why.
          </li>
          <li>
            <strong>Check-ins and reflections:</strong> the mood you pick for a day or a week, and
            any note you write with a daily check-in.
          </li>
          <li>
            <strong>Breaks and Journey:</strong> how many breaks you took each day, how often you
            opened another app from the block screen, and your Journey milestones with their dates.
          </li>
          <li>
            <strong>Short videos, if you turn on the counter:</strong> the number of short videos per
            hour in Instagram Reels, YouTube Shorts and TikTok, and the times when counting was off.
          </li>
          <li>
            <strong>Setup answers:</strong> why you installed FocusTrace, what you want more time
            for, how much time you want back, the apps you picked, when you tend to scroll, and the
            help, limit and break length you chose. They are deleted when you finish setup; the
            limits, preferred usage times or breaks you set up with them stay. If you skip setup,
            they are kept until you finish it, tap “Delete setup answers” in Settings or delete your
            local data.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="What we collect or share">
        <p>
          FocusTrace makes no network connections of its own. It sends nothing to us or to anyone
          else, contains no advertising, analytics or crash-reporting services, and we cannot see
          your data. What Android’s backup and your own exported files do is described under
          Backups and exports.
        </p>
        <p>
          If you use “Send feedback”, your own mail app opens, and we receive only what you send,
          including your email address. We use it to answer you and improve the app, and delete it if
          you ask. Links to these pages open in your browser.
        </p>
        <p>
          Like every developer on Google Play, we can see statistics from Google about installs,
          ratings and crashes. Google collects them under its own privacy policy, and they do not
          include your FocusTrace history.
        </p>
      </LegalSection>

      <LegalSection title="Purchases">
        <p>
          FocusTrace is currently free, so we process no payment or purchase data. We may introduce
          optional paid features or subscriptions in the future. Before they are available, we will
          update this policy to say what purchase data is used.
        </p>
      </LegalSection>

      <LegalSection title="Accessibility service (optional)">
        <p>
          Blocking Instagram Reels or YouTube Shorts, and counting short videos, need Android’s
          Accessibility service. FocusTrace explains this and asks you to agree first, and the
          service runs only if you turn it on in Android’s settings.
        </p>
        <LegalList>
          <li>
            <strong>Where it works:</strong> only in Instagram, YouTube and TikTok. TikTok is only
            counted, not blocked this way.
          </li>
          <li>
            <strong>What it checks:</strong> which screen is open and how far you scroll. When a Reel
            or Short you blocked opens, it goes back, pauses the sound and, if the player is still
            there, shows the block screen.
          </li>
          <li>
            <strong>What it saves:</strong> the number of short videos per hour and the times
            counting was off, if the counter is on, and the times Reels or Shorts were blocked. It
            does not save captions, names, messages or anything you type.
          </li>
          <li>
            <strong>Turning it off:</strong> at any time in Android’s Accessibility settings. While it
            is on, it keeps checking those three apps, but saves nothing unless you use one of these
            features.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Backups and exports">
        <LegalList>
          <li>
            <strong>Export data</strong> in Settings writes a file to a place you choose. It contains
            your usage history, blocked attempts, check-ins with their notes, reflections, Journey
            milestones, daily break counts, counts of apps opened from the block screen, limits and
            settings. It does not contain short video counts, setup answers or the older totals that
            Android kept. The file is not encrypted, so keep it private.
          </li>
          <li>
            <strong>Import data</strong> reads a file you choose and merges it with the data on your
            phone. Nothing is uploaded.
          </li>
          <li>
            <strong>Google backup:</strong> if it is on, Android may copy FocusTrace’s data, including
            check-in notes, blocked attempts and any setup answers still stored, to your own Google
            account. You can turn this off in Android’s settings.
          </li>
          <li>
            <strong>Moving to a new phone:</strong> if you copy your apps and data, Android may
            include FocusTrace’s data, even if Google backup is off.
          </li>
          <li>
            Short video counts are left out of both. We have no access to your backups or files.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Permissions">
        <LegalList>
          <li>
            <strong>Usage access:</strong> to measure screen time per app and apply your limits.
          </li>
          <li>
            <strong>Display over other apps:</strong> to show the block screen, the break screen, the
            glow and a small time card.
          </li>
          <li>
            <strong>Notifications and foreground service:</strong> to keep your limits running, warn
            you before one is reached, send the reminders you turn on, and tell you when a permission
            your limits need is off.
          </li>
          <li>
            <strong>Run at startup:</strong> to restart your limits after a reboot or app update.
          </li>
          <li>
            <strong>Vibration:</strong> for optional feedback.
          </li>
          <li>
            <strong>Internet:</strong> declared for a possible future feature. This version does not
            use it.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="How your data is protected">
        <p>
          It is kept in the app’s private storage, which Android keeps away from other apps.
        </p>
      </LegalSection>

      <LegalSection title="How long it is kept, and how to delete it">
        <p>FocusTrace keeps your data until you delete it.</p>
        <LegalList>
          <li>
            <strong>Delete local data</strong> in Settings deletes your history, blocked attempts,
            check-ins, reflections, Journey progress, counts, setup answers, limits and settings. Your
            language and theme, the vibration setting of the block screen and whether the short video
            counter is on are kept, as are technical records such as saved app icons.
          </li>
          <li>
            <strong>Android’s own usage record</strong> is not deleted. While usage access is on,
            FocusTrace reads it again: up to the last week in detail, and older daily and monthly
            totals for as long as Android keeps them. To prevent that, turn off usage access.
          </li>
          <li>
            <strong>Uninstalling</strong> deletes the data too, unless you choose to keep it when
            Android asks.
          </li>
          <li>Files you exported and Android’s own backups are yours to delete.</li>
          <li>
            If you created a FocusTrace account in an earlier test version, see{" "}
            <a className={legalLink} href="/focustrace/delete-account.html">
              how to delete it
            </a>
            . The current app has no accounts.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Children">
        <p>FocusTrace is not directed at children under 13.</p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          If FocusTrace starts to handle data differently, a new version of this policy is published
          at this address, with a new date, before that change ships.
        </p>
      </LegalSection>

      <LegalContact />
    </LegalPageLayout>
  );
}
