export interface ResumeRole {
  title: string;
  period: string;
  employmentType: string;
  location: string;
  bullets: string[];
}

export interface ResumeExperience {
  company: string;
  totalTenure?: string;
  roles: ResumeRole[];
}

export const resumeData = {
  name: "Muhammad Ramdhan",
  handle: "dhandev / @Dhanfinix",
  title: "Android & AI-Assisted Software Engineer",
  location: "Jakarta, Indonesia",
  email: "dhandeveloper22@gmail.com",
  website: "dhandev.tech",
  github: "github.com/Dhanfinix",
  linkedin: "linkedin.com/in/muhramdhan19",
  summary:
    "Android Developer with 4 years of professional experience at EDTS shipping large-scale consumer and enterprise applications (Poinku, Klik Indomaret, Indopaket TMS, LPI). Focused on AI-assisted software development: combining agentic coding workflows with strict architecture boundaries, OS-level debugging, and automated verification to ship production products across Android, macOS, and the web.",
  experience: [
    {
      company: "EDTS",
      totalTenure: "4 yrs",
      roles: [
        {
          title: "Android Developer",
          period: "Jan 2025 – Present",
          employmentType: "Full-time",
          location: "South Jakarta, Indonesia",
          bullets: [
            "Lead Google Play Store compliance initiatives and SDK/platform upgrades across production Android applications.",
            "Architect, maintain, and ship features for high-traffic retail and enterprise Android apps.",
          ],
        },
        {
          title: "Associate Android Developer",
          period: "Jan 2024 – Dec 2024",
          employmentType: "Full-time",
          location: "South Jakarta, Indonesia",
          bullets: [
            "Developed and maintained production Android applications including Poinku (Indomaret), Klik Indomaret, LPI, LPI Pati, and Indopaket TMS.",
          ],
        },
        {
          title: "Technology Management Trainee",
          period: "Jan 2023 – Feb 2024",
          employmentType: "Contract",
          location: "Central Jakarta, Indonesia",
          bullets: [
            "Contributed to production Android delivery across Poinku (Indomaret), LPI (Sugarcane Agricultural Administration System), and eMart (mini self-service mart).",
          ],
        },
      ],
    },
    {
      company: "Bangkit Academy (Google, Tokopedia, Gojek, & Traveloka)",
      roles: [
        {
          title: "Mobile Development Cohort",
          period: "Feb 2022 – Jul 2022",
          employmentType: "Program",
          location: "Bandung, Indonesia",
          bullets: [
            "Graduated from the 6-month Android Mobile Development track; co-built ReCam, a capstone Android application providing ML-based handicraft recommendations.",
          ],
        },
      ],
    },
  ] as ResumeExperience[],
  selectedProducts: [
    {
      name: "Slow Down",
      slug: "slow-down",
      meta: "Android · Kotlin · Local VpnService",
      summary:
        "Two-module (:app + :throttle) userspace TCP/IP traffic shaper reviving dial-up speeds for doom-scroll friction. Measured 383.6 kbps at a 384 kbps cap on Android 16 LTE; 42 JVM tests, 2.5 MB R8 APK.",
    },
    {
      name: "Worksheet Studio",
      slug: "worksheet",
      meta: "Web · React 19 · TypeScript · PostgreSQL",
      summary:
        "K-12 (SD–SMA) worksheet studio featuring a 3-attempt AI reliability ladder, Zod export gate, TipTap + KaTeX/MathLive editor, 609 vector science diagrams, and multi-page A4 PDF export.",
    },
    {
      name: "Konekin",
      slug: "konekin",
      meta: "macOS (Swift) · Android USB Reverse Tethering",
      summary:
        "Native Swift AppKit menu bar supervisor bundling adb and gnirehtet.jar with emulator filtering, orphaned-process detection, ADB recovery tools, and DMG distribution.",
    },
    {
      name: "Sukun",
      slug: "sukun",
      meta: "Android · Play Store (dhanfinix.android.sukun, v1.2.0)",
      summary:
        "Published prayer-time auto-silent utility built with Jetpack Compose M3, Room, DataStore, and a rolling 24-hour AlarmManager + goAsync() scheduler resilient to Doze mode and cross-midnight rollovers.",
    },
  ],
  education: [
    {
      school: "Universitas Ahmad Dahlan",
      degree: "Bachelor of Education in Physics (S.Pd.)",
      period: "Jul 2018 – Aug 2022",
      details:
        "Chairman of HMPS Pendidikan Fisika (2020–2021), KN-MIPA Wilayah V, PHP2D, Bangkit 2022.",
    },
  ],
  certifications: [
    {
      name: "Belajar Membuat Aplikasi Android dengan Jetpack Compose",
      issuer: "Dicoding Indonesia",
      date: "Apr 2025 – Apr 2028",
      credentialId: "72ZD532ELZYW",
    },
    {
      name: "Menjadi Android Developer Expert",
      issuer: "Dicoding Indonesia",
      date: "Nov 2022 – Nov 2025",
      credentialId: "MEPJKYV7WX3V",
    },
  ],
  skills: [
    {
      category: "Mobile & Native",
      items:
        "Kotlin, Jetpack Compose (Material 3), Android SDK (VpnService, AlarmManager, Room, DataStore, Retrofit), Swift (macOS AppKit)",
    },
    {
      category: "Web & Data",
      items:
        "TypeScript, React 19, Next.js, Tailwind CSS, Node.js, PostgreSQL, Supabase, Zod, TipTap, KaTeX, jsPDF",
    },
    {
      category: "AI-Assisted Engineering & QA",
      items:
        "Agentic coding workflows (Antigravity, Kiro), structured LLM validation & repair pipelines, JVM unit tests, Vitest, PGlite, Playwright, GitHub Actions",
    },
  ],
} as const;
