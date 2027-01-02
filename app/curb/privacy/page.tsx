import CopyrightYear from "@/app/components/CopyrightYear";

export const metadata = {
  title: "Privacy Policy — Curb",
  description: "Privacy policy for Curb across Apple platforms.",
};

const navLinks = [
  { label: "Features", href: "/curb/#features" },
  { label: "Support", href: "/curb/support" },
  { label: "Privacy", href: "/curb/privacy" },
  { label: "carsonjs.me", href: "/" },
];

export default function Privacy() {
  return (
    <main style={{ fontFamily: "'Georgia', serif" }} className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-100 dark:border-zinc-800">
        <a 
          href="/curb" 
          className="text-lg font-extrabold" 
        >
          Curb
        </a>
        <ul className="flex gap-6 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-red-500 transition-colors no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 pt-12 pb-32 flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 26, 2026</p>
        </div>

        <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
          This privacy policy explains how Curb (the Application), a free vehicle management app developed by Carson Smith (the Service Provider), handles your information across iPhone, iPad, Mac, and Apple Watch.
        </p>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">What information does Curb use?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Curb stores the garage information you enter or import, including vehicle details, odometer readings, fuel and charging logs, service history, reminders, notes, and optional vehicle photos, registration and insurance details, and entry locations. It uses this information to organize your vehicles, calculate statistics, and provide reminders. Curb does not require a separate account, operate its own data servers, or use your garage data for advertising or tracking.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">How does Curb use location and photos?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            With your permission, Curb can use your current location while you are adding an entry. You can also enter a location manually or select one on a map. Apple location and Maps services may process location information and search queries to identify nearby places, look up addresses, and display maps. Saved location names and coordinates become part of your garage records and can sync through iCloud. You can turn off Auto-detect Location in Curb or change location access in your device settings.
          </p>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Vehicle photos are optional and saved with your vehicle. When you choose to scan a fuel receipt, pump display, or service invoice, Curb recognizes text and extracts fields on your device using Apple’s Vision framework, Apple Intelligence when available, and local parsing. The scanner does not upload receipt images to an AI service. Only the fields you choose to save become part of your garage records and can sync through iCloud.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">How does iCloud sync work?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Your garage is stored on your device. When iCloud is available and enabled for Curb, garage records (including saved vehicle photos and entry locations) and supported preferences sync through Apple’s iCloud services using your personal Apple Account. Apple Watch can also exchange garage updates directly with your paired iPhone. Curb does not maintain its own copy of your garage on a developer-operated server. Apple processes information through its services under its own{" "}
            <a href="https://www.apple.com/legal/privacy/" className="text-red-500 hover:underline">
              privacy policy
            </a>.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">How can I manage or delete my data?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            You can edit or delete individual records and vehicles in Curb, or use Settings → Data → Delete All Vehicles to remove your garage and its associated records. If iCloud sync is active, deletions are intended to sync to your other connected devices. Curb keeps your garage records so your history remains available until you choose to delete them. You can export a backup from Settings → Data, and you can manage Curb’s iCloud access in your Apple Account settings. Uninstalling the app alone does not necessarily delete data already stored in iCloud. Copies you export or save separately are yours to manage. If you have questions about removing data, contact support@carsonjs.me.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Children</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Curb is not directed at children under the age of 13.
          </p>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            The Service Provider does not knowingly collect personally identifiable information from children. The Service Provider encourages all children to never submit any personally identifiable information through the Application and/or Services. Parents and legal guardians are encouraged to monitor their children's Internet usage and to help enforce this Policy by instructing their children never to provide personally identifiable information through the Application and/or Services without their permission. If you have reason to believe that a child has provided personally identifiable information to the Service Provider, please contact us at{" "}
            <a href="mailto:support@carsonjs.me" className="text-red-500 hover:underline">
              support@carsonjs.me
            </a>{" "}
            so that we can take the necessary actions. You must also be at least 16 years of age to consent to the processing of your personally identifiable information in your country.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Security</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Curb uses Apple platform storage and iCloud protections for your garage data. No storage or transmission method can guarantee absolute security. Protect your device and Apple Account, and store any exported backups securely.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Changes</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            This Privacy Policy may be updated from time to time for any reason. The Service Provider will notify you of any changes by updating this page with the new Privacy Policy. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Your Consent</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            By using the Application, you are consenting to the processing of your information as set forth in this Privacy Policy now and as amended by the Service Provider.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Contact Us</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            If you contact Curb for support, any information you choose to send, including your email address and message, is used to respond to your request. You can contact us with privacy questions or to request deletion of information you have sent for support at{" "}
            <a href="mailto:support@carsonjs.me" className="text-red-500 hover:underline">
              support@carsonjs.me
            </a>.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12">
        <div className="max-w-2xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-400">© <CopyrightYear /> Carson Smith. Built in San Jose, California.</p>
          <a
            href="mailto:support@carsonjs.me"
            className="text-sm text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
          >
            support@carsonjs.me
          </a>
        </div>
      </footer>

    </main>
  );
}