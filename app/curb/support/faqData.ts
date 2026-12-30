export interface FaqLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  summary: string;
  steps?: string[];
  note?: string;
  links?: FaqLink[];
  keywords: string[];
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export const CURB_APP_STORE_URL =
  "https://apps.apple.com/us/app/curb-your-garage-digitized/id6763365112";

export const CURB_SUPPORT_EMAIL = "support@carsonjs.me";

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started-data",
    title: "Getting Started & Data",
    description: "Importing history, iCloud sync, and backing up your garage.",
    items: [
      {
        id: "supported-import-formats",
        question: "What apps can I bring my data from?",
        summary:
          "Curb currently supports importing Curb JSON backups and text exports from Car Care. Direct importing from other vehicle tracking apps is not supported yet.",
        note: "Want to bring your history over from another app? Email support@carsonjs.me with the name of the app to request import support for a future update.",
        links: [
          {
            label: "Request import support",
            href: `mailto:${CURB_SUPPORT_EMAIL}?subject=Import%20Support%20Request`,
          },
        ],
        keywords: [
          "import",
          "migration",
          "other apps",
          "supported formats",
          "csv",
          "json",
          "car care",
          "backup",
          "feature request",
        ],
      },
      {
        id: "import-car-care",
        question: "How do I import records from Car Care?",
        summary:
          "Curb includes a guided importer for tab-separated text exports from Car Care, letting you confirm units and review every fuel and service record before saving.",
        steps: [
          "During initial garage setup, tap Import History (or Add or Import if you already have vehicles) and choose Car Care Export. From an existing garage, tap + (Add Car), scroll to the bottom, and choose More → Import from Car Care.",
          "Select the original exported text file from Car Care (UTF-8 or UTF-16, up to 10 MB and 20,000 entries).",
          "Step 1 (Vehicle & Units): Review your vehicle details, choose your source odometer, fuel volume, and fuel economy units, and confirm the export time zone.",
          "Step 2 (Review Entries): Inspect, edit, or toggle off individual fuel and service entries, and resolve any flagged issues (such as partial fills or non-USD entries).",
          "Step 3 (Ready to Import): Review the summary, turn on “I’ve reviewed these notes”, and tap Import Car.",
        ],
        note: "Fuel grades, service subtypes, and Car Care reset flags are preserved in entry notes. Photos and reminders aren’t included in Car Care exports, and Curb checks for duplicate imports automatically.",
        keywords: [
          "car care",
          "migrate",
          "import",
          "tsv",
          "txt",
          "transfer",
          "history",
          "reset",
        ],
      },
      {
        id: "transfer-new-device",
        question: "How do I transfer my garage to a new device?",
        summary:
          "Your garage transfers automatically when you sign in with the same Apple Account and use iCloud, or manually using a Curb JSON backup.",
        steps: [
          "Automatic via iCloud: Sign in to the same Apple Account on your new iPhone, iPad, or Mac, confirm iCloud is enabled for Curb, and open the app. Your vehicles, fuel and charging logs, service records, reminders, and settings (theme, units, sort order, and auto-detect location) will sync down automatically.",
          "Manual via JSON backup: On your old device, tap ••• → Settings (or press ⌘, on Mac), scroll to Data, and tap Export Data to save a backup file.",
          "Send the saved .json file to your new device (using AirDrop, Files, or iCloud Drive), then open Curb and choose Import History → Curb Backup during setup, or Settings → Data → Import Data.",
        ],
        note: "JSON backup import restores vehicles and their histories into an empty garage or adds vehicles not yet in your garage. Vehicles already present on the destination device are skipped along with their entries rather than merged or overwritten.",
        keywords: [
          "new iphone",
          "new ipad",
          "new mac",
          "move",
          "migrate",
          "switch devices",
          "icloud",
          "backup",
        ],
      },
      {
        id: "icloud-sync-troubleshooting",
        question: "Why isn’t my data syncing through iCloud?",
        summary:
          "Curb stores your garage in your personal iCloud account and falls back to local storage if iCloud isn’t available when the app opens.",
        steps: [
          "In Curb, open ••• → Settings and scroll to Data. If you see “iCloud sync unavailable — using local storage”, Curb couldn’t connect to your iCloud container on launch.",
          "Open system Settings and verify all devices are signed into the same Apple Account with iCloud enabled for Curb and available iCloud storage.",
          "Confirm you have an active internet connection and temporarily check Low Power Mode or Low Data Mode if sync appears delayed.",
          "Quit and reopen Curb on both devices to trigger an active refresh.",
        ],
        note: "Apple Watch also exchanges updates directly with your paired iPhone over WatchConnectivity in addition to iCloud. If you need to move records right away while troubleshooting, use Settings → Data → Export Data.",
        keywords: [
          "icloud",
          "sync",
          "cloudkit",
          "not syncing",
          "missing cars",
          "apple watch",
          "local storage",
        ],
      },
      {
        id: "export-restore-data",
        question: "How do I export or restore my data?",
        summary:
          "Export your entire garage to a portable JSON backup file to restore vehicles and their histories into an empty garage, or to import additional vehicles into an existing garage.",
        steps: [
          "To export: Open ••• → Settings (or press ⌘, on Mac), scroll to Data, and tap Export Data. Save the generated curb-backup-YYYY-MM-DD.json file to Files or iCloud Drive.",
          "To restore: Open ••• → Settings → Data → Import Data (or pick Import History → Curb Backup during first-time setup) and choose your .json backup file.",
        ],
        note: "Backups include vehicles, photos, registration and insurance fields, fuel and charging entries, service history, and service reminders. Importing skips any vehicle already present in your garage (matched by ID) along with all of its entries—it does not merge missing records into existing vehicles or overwrite them.",
        keywords: [
          "backup",
          "json",
          "export",
          "restore",
          "import",
          "archive",
          "save",
        ],
      },
    ],
  },
  {
    id: "vehicle-tracking",
    title: "Vehicle Tracking",
    description: "Managing cars, EV mode, reminders, efficiency, and appearance.",
    items: [
      {
        id: "add-vehicle-ev-mode",
        question: "How do I add a vehicle or switch to EV mode?",
        summary:
          "Add gas or electric vehicles right from your garage, and switch any vehicle between fuel tracking and charging logs whenever needed.",
        steps: [
          "From Your Curb, tap + (Add Car) in the toolbar (or press ⌘N on Mac/iPad).",
          "Type or pick a Make and Model (tap the list icon to browse the built-in catalog), enter the Year and current Odometer, and optionally add a photo, notes, or Registration & Insurance details.",
          "Toggle Electric Vehicle on if you want charging logs instead of fuel fill-ups. Curb also turns EV mode on automatically for recognized electric makes and models.",
          "To switch an existing vehicle later, open the vehicle, tap Edit (the pencil icon, or press ⌘E on Mac), toggle Electric Vehicle, and tap the checkmark to save.",
        ],
        note: "Enabling Electric Vehicle replaces fuel tracking with a charging log (kWh, price per kWh, charger level, and mi/kWh or km/kWh).",
        keywords: [
          "add car",
          "new vehicle",
          "electric",
          "ev",
          "charging",
          "tesla",
          "rivian",
          "kwh",
          "edit car",
        ],
      },
      {
        id: "mileage-service-reminders",
        question: "How do I set up mileage-based service reminders?",
        summary:
          "Create recurring mileage intervals or one-time odometer milestones so Curb alerts you as soon as your logged mileage reaches the threshold.",
        steps: [
          "Open your vehicle and tap the Reminders card, then tap + to open New Reminder.",
          "Enter a service name (or tap the list icon to pick a common maintenance item).",
          "Choose Recurring and enable By Miles (or By Kilometers in Metric) to enter a repeat interval or tap a preset chip. You can also turn on By Time to trigger by whichever comes first.",
          "Or choose Mileage for a one-time reminder and enter your Target Odometer reading, then tap the checkmark to save.",
        ],
        note: "When a logged fuel, charge, or service entry pushes your odometer past a reminder’s threshold, Curb highlights the reminder and sends a notification if notifications are allowed. Tap Done to advance a recurring reminder or clear a one-time milestone.",
        keywords: [
          "reminders",
          "oil change",
          "maintenance",
          "mileage",
          "odometer",
          "notifications",
          "recurring",
          "service",
        ],
      },
      {
        id: "missed-fill-up",
        question: "What should I do if I miss a fill-up?",
        summary:
          "Mark the next fill-up as having a missed entry so your fuel economy stays accurate without losing track of what you spent.",
        steps: [
          "When logging your next fill-up in New Fuel, scroll to the bottom and turn on “Missed a fill-up since the last entry”.",
          "Save the entry as usual. Curb excludes that incomplete interval from your MPG or L/100km averages, keeps the purchase in your spending totals, and resumes efficiency tracking from that fill-up forward.",
          "To update an older entry, open it from Fuel History, toggle “Missed a fill-up since the last entry”, and save.",
        ],
        note: "If you forget to toggle it and the implied efficiency looks unusually high compared to your recent history (or exceeds 150 MPG), Curb prompts you with an Unusually High Efficiency alert so you can mark it as a missed fill-up right away.",
        keywords: [
          "missed",
          "forgot",
          "fill-up",
          "fill up",
          "mpg",
          "efficiency",
          "skewed",
          "unusual",
          "gas",
        ],
      },
      {
        id: "units-color-theme",
        question: "How do I change my measurement units or color theme?",
        summary:
          "Switch between Imperial and Metric units or pick from 12 color themes in Settings—both preferences sync across your devices.",
        steps: [
          "From your garage, tap ••• → Settings (or press ⌘, on Mac).",
          "Under Units, pick Imperial (mi, gal, MPG, mi/kWh) or Metric (km, L, L/100km, km/kWh).",
          "Under Appearance, swipe through the 12 color themes (Curb Red, Ember, Sunset, Linen, Citrus Pop, Forest, Coastal, Aurora, Cobalt, Electric Plum, Rose Quartz, and Graphite) to update app accents, Statistics charts, and widgets.",
        ],
        note: "Switching units only changes how measurements are displayed—your stored records are never altered.",
        keywords: [
          "units",
          "metric",
          "imperial",
          "kilometers",
          "km",
          "liters",
          "theme",
          "color",
          "appearance",
        ],
      },
    ],
  },
  {
    id: "apple-platform-features",
    title: "Apple Platform Features",
    description: "Widgets, Control Center, Siri & Shortcuts, and on-device scanning.",
    items: [
      {
        id: "home-lock-screen-widgets",
        question: "How do I add Home Screen and Lock Screen widgets?",
        summary:
          "Keep efficiency, monthly spending, upcoming service, and one-tap logging right on your Home Screen and Lock Screen.",
        steps: [
          "Home Screen: Touch and hold an empty area of your Home Screen until apps jiggle, tap Edit (or +) → Add Widget, search for Curb, choose a widget and size, and tap Add Widget.",
          "Lock Screen: Touch and hold your Lock Screen, tap Customize → Lock Screen, tap the widget area, and select Curb.",
          "Choose a vehicle: Tap a placed widget while customizing (or long-press a Home Screen widget and choose Edit Widget) to assign a specific car. Leaving Car unset follows your most recently used vehicle.",
        ],
        note: "Home Screen widgets include Vehicle (Small, Medium), Next Service (Small, Medium), Monthly Spend (Small, Medium, Large), Efficiency Trend (Medium, Large), and Quick Log (Small). Lock Screen widgets include Efficiency, Monthly Spend, Quick Log (Circular, Rectangular, Inline), and Next Service (Rectangular, Inline).",
        keywords: [
          "widgets",
          "home screen",
          "lock screen",
          "monthly spend",
          "next service",
          "efficiency",
          "quick log",
        ],
      },
      {
        id: "control-center-quick-logging",
        question: "How do I set up Control Center quick logging?",
        summary:
          "Add Curb’s Quick Log control to Control Center, your Lock Screen, or the Action Button to jump into a fuel or charge entry for any vehicle in your garage.",
        steps: [
          "Swipe down from the top-right corner of your screen to open Control Center.",
          "Tap + in the top-left corner (or touch and hold an empty area), then tap Add a Control.",
          "Search for Curb and choose Quick Log.",
          "Optional: You can also assign Curb → Quick Log to a Lock Screen bottom control slot while customizing your Lock Screen, or to the Action Button in iOS Settings → Action Button → Controls.",
        ],
        note: "Unlike the Quick Log widget (which targets one configured car), the Quick Log control lets you pick any vehicle from your garage each time you press it.",
        keywords: [
          "control center",
          "quick log",
          "action button",
          "lock screen control",
          "fast",
          "shortcut",
        ],
      },
      {
        id: "siri-and-shortcuts",
        question: "What can I do with Siri and Shortcuts?",
        summary:
          "Curb ships with 10 built-in App Shortcuts that work immediately in Siri, Spotlight, and the Shortcuts app with no setup required.",
        steps: [
          "Log entries by voice or automation: “Log fuel in Curb”, “Log fuel for [vehicle] in Curb”, “Log a charge in Curb”, “Add a service record in Curb”, or “Start an entry in Curb”.",
          "Check stats and open vehicles: “Show car stats in Curb”, “What’s my fuel economy in Curb”, “What’s my mileage in Curb”, or “Open [vehicle] in Curb”.",
          "Manage maintenance reminders: “Show service reminders in Curb”, “Add a reminder in Curb”, or “Complete a reminder in Curb”.",
          "Search your garage: “Search Curb” to find vehicles, fuel, charging, service entries, and reminders (also indexed in Spotlight).",
        ],
        note: "In the Shortcuts app, you can combine Curb actions into automations and choose Imperial or Metric units for numeric inputs. Shortcuts accept dates, text locations, and notes, though they don’t attach photos or scan receipts.",
        keywords: [
          "siri",
          "shortcuts",
          "voice",
          "automation",
          "app intents",
          "spotlight",
          "carplay",
        ],
      },
      {
        id: "ai-receipt-scanning",
        question: "Why isn’t AI receipt scanning available on my device?",
        summary:
          "Curb uses on-device Apple Intelligence alongside Vision OCR for smarter parsing of fuel receipts, gas pump displays, and service invoices.",
        steps: [
          "Verify your device supports Apple Intelligence and is running iOS, iPadOS, or macOS 26 or later.",
          "Open system Settings → Apple Intelligence & Siri (or Intelligence & Siri) and make sure Apple Intelligence is turned on and the on-device model has finished downloading.",
          "Return to New Fuel or New Service in Curb and tap the scan button to take a photo or choose one from your library.",
        ],
        note: "Even when Apple Intelligence isn’t available, Curb still scans receipts using standard on-device Vision OCR and pattern matching. Curb does not upload receipt images for scanning. On Mac, use Attach Receipt to select a saved image file.",
        keywords: [
          "ai",
          "apple intelligence",
          "receipt",
          "scan",
          "scanner",
          "ocr",
          "camera",
          "pump",
          "foundation models",
        ],
      },
    ],
  },
  {
    id: "privacy-support",
    title: "Privacy & Support",
    description: "How your data is stored, privacy commitments, and getting help.",
    items: [
      {
        id: "where-data-stored",
        question: "Where is my vehicle data stored?",
        summary:
          "All of your vehicle data lives locally on your device and syncs privately across your devices through your personal iCloud account.",
        note: "Curb does not run any external backend servers or third-party databases. Only devices signed into your Apple Account can access your garage.",
        keywords: [
          "storage",
          "where",
          "server",
          "cloud",
          "icloud",
          "local",
          "swiftdata",
          "security",
        ],
      },
      {
        id: "collect-share-data",
        question: "Does Curb collect or share my data?",
        summary:
          "Curb does not collect your garage data on developer-operated servers. It contains no ads, no third-party analytics, no tracking SDKs, and requires no account registration.",
        note: "Location and photo access are optional. Saved vehicle photos and entry locations can sync through your personal iCloud account. Receipt recognition runs on-device; fields you save from a scan become part of your synced garage.",
        links: [{ label: "Read the Privacy Policy", href: "/curb/privacy" }],
        keywords: [
          "privacy",
          "tracking",
          "analytics",
          "ads",
          "third party",
          "collect",
          "share",
          "location",
        ],
      },
      {
        id: "report-bug-request-feature",
        question: "How do I report a bug or request a feature?",
        summary:
          "Send an email to support@carsonjs.me—you can also open the email link directly inside Curb under Settings → Developer.",
        steps: [
          "Include your device model (for example, iPhone 16 Pro, iPad Air, or MacBook Pro).",
          "Include your OS version (for example, iOS 26.5 or macOS 26).",
          "Include your Curb version, found inside the app under ••• → Settings → About → Version.",
          "Share what you were doing when the issue happened, plus screenshots if they help illustrate the problem or idea.",
        ],
        links: [
          {
            label: "Email support@carsonjs.me",
            href: `mailto:${CURB_SUPPORT_EMAIL}?subject=Curb%203.0%20Support`,
          },
          {
            label: "View Curb on the App Store",
            href: CURB_APP_STORE_URL,
            external: true,
          },
        ],
        keywords: [
          "bug",
          "issue",
          "problem",
          "crash",
          "feature",
          "request",
          "feedback",
          "email",
          "contact",
          "help",
        ],
      },
    ],
  },
];
