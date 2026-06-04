// Acceptance-email PREVIEW generator.
//
// Standalone, throwaway approval artifact. Defines the unified email layout +
// per-location data table that the real lib/acceptanceEmail.ts module will hold,
// and renders all five locations to HTML so Austin can sign off on copy + design
// before we write production code. Run: `node generate.mjs` from this folder.
//
// Values marked ⚠ below are DEFAULTS chosen to render the preview; they are the
// open flags from the design and are called out in the gallery banner.

import { writeFileSync } from "node:fs";

// ── Brand ──────────────────────────────────────────────────────────────────
const JP = {
  blue: "#1f98ea",
  blue700: "#1670b0",
  orange: "#ea6f0b",
  green: "#20c997",
  ink900: "#212529",
  ink800: "#495057",
  ink500: "#868e96",
  ink200: "#e9ecef",
  ink100: "#f1f3f5",
  ink50: "#f8f9fa",
};

// ── Semester config (the ONLY block edited each term) ───────────────────────
const SEMESTER = {
  label: "Fall 2026", // ⚠ source greeting said "Fall 2025" but lists 2026 dates
  orientationDate: "September 2nd",
  cohortDates: {
    Tuesday: { start: "September 15, 2026", end: "November 3, 2026" },
    Thursday: { start: "September 17, 2026", end: "November 5, 2026" },
  },
  photoReleaseUrl: "https://form.jotform.com/242395135520048",
  graduateStoriesUrl: "https://www.jobspartnership.org/stories/",
  websiteUrl: "https://jobspartnership.org/",
};

// ── PSAs (signature + Reply-To) ─────────────────────────────────────────────
const PSAS = {
  Carrie: {
    name: "Carrie Ashby",
    title: "Participant Success Advisor",
    phone: "(407) 641-0755 x112",
    email: "cashby@jobspartnership.org",
  },
  Reeta: {
    name: "SaReeta Brown",
    title: "Participant Success Advisor",
    phone: "(407) 641-0755 x109",
    email: "sbrown@jobspartnership.org",
  },
};

// ── Per-location data table (keyed by the app's appointment_location_name) ──
const LOCATION_LETTERS = {
  "Reeves Center Winter Park": {
    letterName: "Reeves Center",
    address: "1100 N Fern Creek Ave, Orlando, FL 32803", // ⚠ token says "Winter Park"
    mapsUrl:
      "https://www.google.com/maps/place/1100+N+Fern+Creek+Ave,+Orlando,+FL+32803",
    classDay: "Tuesday",
    classTime: "6:00pm – 9:00pm",
    psa: "Carrie",
  },
  "First Baptist Orlando": {
    letterName: "First Embrace (formerly First Life Center for Pregnancy) — First Orlando Campus",
    address: "3125 Bruton Blvd STE B, Orlando, FL 32805", // ⚠ mapping.ts says 3000 S. John Young Pkwy
    mapsUrl:
      "https://www.google.com/maps/place/3125+Bruton+Blvd,+Orlando,+FL+32805",
    classDay: "Tuesday",
    classTime: "6:00pm – 9:00pm",
    psa: "Carrie",
  },
  "Holy Cross Episcopal": {
    letterName: "Holy Cross Episcopal Church",
    address: "401 S Park Ave, Sanford, FL 32771",
    mapsUrl:
      "https://www.google.com/maps/place/401+S+Park+Ave,+Sanford,+FL+32771",
    classDay: "Thursday",
    classTime: "6:00pm – 9:00pm",
    psa: "Carrie",
  },
  "Mosaic Church": {
    letterName: "Mosaic Church",
    address: "14175 West Colonial Drive, Winter Garden, FL 34787",
    mapsUrl: null,
    classDay: "Thursday",
    classTime: "9:00am – 12:00pm",
    psa: "Reeta",
  },
  "Washington Shores Church of Christ": {
    letterName: "Washington Shores Church of Christ",
    address: "2818 Orange Center Boulevard, Orlando, FL 32805",
    mapsUrl: null,
    classDay: "Thursday",
    classTime: "6:00pm – 9:00pm",
    psa: "Reeta",
  },
};

const SUBJECT = "Congratulations — welcome to LifeWorks!"; // ⚠ proposed

// ── Unified email layout ────────────────────────────────────────────────────
function renderAcceptanceEmail({ token, firstName }) {
  const loc = LOCATION_LETTERS[token];
  const psa = PSAS[loc.psa];
  const dates = SEMESTER.cohortDates[loc.classDay];

  const signaturePhone = psa.phone
    ? `<div style="color:${JP.ink800};font-size:13px;line-height:1.6;">${psa.phone}</div>`
    : "";

  const mapLink = loc.mapsUrl
    ? ` &nbsp;<a href="${loc.mapsUrl}" style="color:${JP.blue700};text-decoration:underline;font-size:13px;">View map →</a>`
    : "";

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${SUBJECT}</title></head>
<body style="margin:0;padding:24px 12px;background:${JP.ink50};font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:${JP.ink900};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
   <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid ${JP.ink200};border-radius:18px;overflow:hidden;">

      <!-- header band -->
      <tr><td style="background:${JP.blue};padding:26px 32px;">
        <img src="jpf-brandmark-white.svg" alt="Jobs Partnership" width="200" style="display:block;height:auto;border:0;">
      </td></tr>

      <!-- hero -->
      <tr><td style="padding:32px 32px 8px;">
        <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:${JP.green};font-weight:700;">You're accepted</div>
        <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;font-weight:700;color:${JP.ink900};">Congratulations, ${firstName}!</h1>
      </td></tr>

      <!-- intro -->
      <tr><td style="padding:14px 32px 0;color:${JP.ink800};font-size:15px;line-height:1.6;">
        <p style="margin:0 0 14px;">Congratulations on your acceptance into the <strong>${SEMESTER.label} Jobs Partnership LifeWorks Program</strong>! We are so excited to meet you.</p>
        <p style="margin:0 0 14px;">Your next step is to complete the <strong>New Participant Orientation</strong> — a mandatory event taking place on <strong>${SEMESTER.orientationDate}</strong>. Your orientation time and location will be emailed to you as we get closer to classes. Orientation gives you a sneak peek into the time you'll spend in the LifeWorks Program and the things you have to look forward to. We're excited to journey along with you this season!</p>
      </td></tr>

      <!-- class info box -->
      <tr><td style="padding:8px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${JP.ink50};border:1px solid ${JP.ink200};border-radius:14px;">
          <tr><td style="padding:18px 20px;">
            <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${JP.blue700};font-weight:700;margin-bottom:6px;">Class information</div>
            <div style="font-size:15px;color:${JP.ink900};line-height:1.55;">Classes meet every <strong>${loc.classDay}</strong>, from <strong>${loc.classTime}</strong>,<br>from <strong>${dates.start}</strong> through <strong>${dates.end}</strong>.</div>
            <div style="font-size:13px;color:${JP.ink500};margin-top:8px;">Please mark these dates on your calendar — you don't want to miss this opportunity to change your life.</div>
          </td></tr>
        </table>
      </td></tr>

      <!-- location box -->
      <tr><td style="padding:14px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${JP.ink50};border:1px solid ${JP.ink200};border-radius:14px;">
          <tr><td style="padding:18px 20px;">
            <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${JP.orange};font-weight:700;margin-bottom:6px;">Your location</div>
            <div style="font-size:15px;color:${JP.ink900};font-weight:600;line-height:1.4;">${loc.letterName}</div>
            <div style="font-size:14px;color:${JP.ink800};margin-top:2px;">${loc.address}${mapLink}</div>
          </td></tr>
        </table>
      </td></tr>

      <!-- photo release CTA -->
      <tr><td style="padding:22px 32px 6px;">
        <p style="margin:0 0 14px;color:${JP.ink800};font-size:15px;line-height:1.6;">As part of your enrollment process, please take a moment to complete the required Photo Release Form.</p>
        <a href="${SEMESTER.photoReleaseUrl}" style="display:inline-block;background:${JP.orange};color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:13px 24px;border-radius:12px;">Complete Photo Release Form →</a>
      </td></tr>

      <!-- closing + grad stories -->
      <tr><td style="padding:20px 32px 0;color:${JP.ink800};font-size:15px;line-height:1.6;">
        <p style="margin:0 0 14px;">I look forward to meeting you and helping you move from frustrated and overwhelmed to fearless and empowered. In the meantime, watch how Jobs Partnership has helped others who have gone through our program:</p>
        <p style="margin:0 0 16px;"><a href="${SEMESTER.graduateStoriesUrl}" style="color:${JP.blue700};text-decoration:underline;font-weight:600;">▶ Watch LifeWorks Graduate Stories</a></p>
        <p style="margin:0 0 4px;">If you have any questions before we begin, please don't hesitate to reach out — we're here to support you every step of the way.</p>
        <p style="margin:14px 0 0;font-weight:600;color:${JP.ink900};">Welcome to LifeWorks — we're so glad you're here!</p>
      </td></tr>

      <!-- signature -->
      <tr><td style="padding:22px 32px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${JP.ink200};width:100%;">
          <tr><td style="padding-top:18px;">
            <div style="font-size:15px;font-weight:700;color:${JP.ink900};">${psa.name}</div>
            <div style="color:${JP.ink500};font-size:13px;line-height:1.6;">${psa.title}</div>
            ${signaturePhone}
            <div style="font-size:13px;line-height:1.6;"><a href="mailto:${psa.email}" style="color:${JP.blue700};text-decoration:none;">${psa.email}</a></div>
          </td></tr>
        </table>
      </td></tr>

      <!-- footer -->
      <tr><td style="background:${JP.ink900};padding:22px 32px;">
        <img src="jpf-brandmark-white.svg" alt="Jobs Partnership" width="150" style="display:block;height:auto;border:0;opacity:0.95;margin-bottom:10px;">
        <div style="color:#9aa0a6;font-size:12px;line-height:1.6;">Jobs Partnership of Florida · <a href="${SEMESTER.websiteUrl}" style="color:#9aa0a6;text-decoration:underline;">jobspartnership.org</a></div>
        <div style="color:#6b7177;font-size:11px;line-height:1.6;margin-top:6px;">You're receiving this because you were accepted into the LifeWorks program.</div>
      </td></tr>

    </table>
   </td></tr>
  </table>
</body></html>`;

  return { subject: SUBJECT, html, psa, loc };
}

// ── Render all five + a review gallery ──────────────────────────────────────
const FIRST_NAME = "Jordan"; // sample applicant for preview

const order = [
  "First Baptist Orlando",
  "Reeves Center Winter Park",
  "Holy Cross Episcopal",
  "Mosaic Church",
  "Washington Shores Church of Christ",
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const cards = order.map((token) => {
  const { subject, html, psa, loc } = renderAcceptanceEmail({ token, firstName: FIRST_NAME });
  const file = `${slug(token)}.html`;
  writeFileSync(new URL(file, import.meta.url), html);
  const fromAddr = "Jobs Partnership LifeWorks &lt;lifeworks@[verified-domain]&gt;";
  return `
  <section style="margin:0 auto 40px;max-width:640px;">
    <div style="font-family:ui-monospace,Menlo,monospace;font-size:12px;background:#fff;border:1px solid #e9ecef;border-bottom:none;border-radius:12px 12px 0 0;padding:12px 16px;color:#495057;">
      <div><strong style="color:#868e96;">From:</strong> ${fromAddr}</div>
      <div><strong style="color:#868e96;">Reply-To:</strong> ${psa.email}</div>
      <div><strong style="color:#868e96;">To:</strong> jordan@example.com</div>
      <div><strong style="color:#868e96;">Subject:</strong> ${subject}</div>
      <div style="margin-top:6px;color:#1f98ea;"># Location token: "${token}" → PSA ${loc.psa} &nbsp;·&nbsp; <a href="${file}" style="color:#1670b0;">open standalone ↗</a></div>
    </div>
    <iframe src="${file}" style="width:100%;height:1180px;border:1px solid #e9ecef;border-radius:0 0 12px 12px;background:#f8f9fa;"></iframe>
  </section>`;
}).join("\n");

const banner = `
  <div style="max-width:640px;margin:0 auto 16px;background:#fff7ed;border:1px solid #f5c98a;border-radius:14px;padding:18px 22px;font-size:13px;line-height:1.7;color:#7c3a05;">
    <div style="font-weight:800;font-size:14px;margin-bottom:8px;">❓ One open question for the team</div>
    <div><strong>First Baptist Orlando — which address is correct?</strong> The email currently shows the acceptance letter's <em>3125 Bruton Blvd, “First Embrace” (First Orlando Campus)</em>, but our Salesforce mapping has <em>3000 S. John Young Pkwy</em>. Please confirm which one applicants should see.</div>
  </div>
  <div style="max-width:640px;margin:0 auto 16px;background:#e7f9f3;border:1px solid #aee9d5;border-radius:14px;padding:16px 22px;font-size:13px;line-height:1.7;color:#0b5e45;">
    <div style="font-weight:800;font-size:14px;margin-bottom:6px;">✅ Confirmed</div>
    <ul style="margin:0;padding-left:20px;">
      <li>Semester: <strong>${SEMESTER.label}</strong> · class dates &amp; orientation date as shown.</li>
      <li>Reeves location address: <strong>1100 N Fern Creek Ave, Orlando</strong>.</li>
      <li>PSA signatures &amp; contact info (Carrie &amp; SaReeta) and the Jobs Partnership logo.</li>
    </ul>
  </div>
  <div style="max-width:640px;margin:0 auto 32px;background:#f1f3f5;border:1px solid #e9ecef;border-radius:14px;padding:16px 22px;font-size:12.5px;line-height:1.7;color:#495057;">
    <div style="font-weight:800;font-size:13px;margin-bottom:6px;">ℹ️ For context</div>
    <ul style="margin:0;padding-left:20px;">
      <li>The five original per-location letters are unified into one consistent layout &amp; voice, so wording differs slightly from each original.</li>
      <li>Each email opens with “Congratulations, {first name}!” and the subject is “${SUBJECT}”.</li>
      <li>Logo shown here is the SVG brandmark; the production email will use a hosted PNG (some email apps drop SVG). Sample applicant: “Jordan”.</li>
    </ul>
  </div>`;

const gallery = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>LifeWorks acceptance email — previews</title></head>
<body style="margin:0;padding:32px 16px;background:#eef1f4;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:640px;margin:0 auto 24px;">
    <h1 style="margin:0 0 4px;font-size:22px;color:#212529;">LifeWorks acceptance email — 5 location previews</h1>
    <p style="margin:0;color:#868e96;font-size:14px;">Unified layout + per-location data table · sample applicant “${FIRST_NAME}”</p>
  </div>
  ${banner}
  ${cards}
</body></html>`;

writeFileSync(new URL("index.html", import.meta.url), gallery);
console.log("Wrote index.html +", order.length, "location files to", new URL(".", import.meta.url).pathname);
