/**
 * SBS Globals — 100% Free Unlimited Google Sheets Inquiry Database + Auto-Email Notifier
 *
 * Setup (takes ~2 minutes, zero cost forever):
 * 1. Create a Google Sheet named "SBS Globals — Website Inquiries"
 * 2. Open Extensions -> Apps Script, replace Code.gs with this file, and click Save.
 * 3. Optional security: set SHARED_SECRET below and add the same value as
 *    GOOGLE_SHEETS_WEBHOOK_SECRET in Vercel Project Settings -> Environment Variables.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web app URL (https://script.google.com/macros/s/.../exec) and save it as
 *    GOOGLE_SHEETS_WEBHOOK_URL in Vercel Project Settings -> Environment Variables, then redeploy.
 */

var SHARED_SECRET = ""; // Optional: match GOOGLE_SHEETS_WEBHOOK_SECRET in Vercel

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || "{}");

    if (SHARED_SECRET && payload.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create header row on first submission
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp (UTC)",
        "Status",
        "Office",
        "Name",
        "Organization",
        "Email",
        "Phone / WhatsApp",
        "Scope / Standard",
        "Project Notes",
      ]);
      sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    // Prevent spreadsheet formula injection by prefixing leading = + - @
    function safeCell(val) {
      var s = String(val || "").trim();
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    }

    sheet.appendRow([
      safeCell(payload.submittedAt || new Date().toISOString()),
      "New",
      safeCell(payload.office),
      safeCell(payload.name),
      safeCell(payload.company),
      safeCell(payload.email),
      safeCell(payload.phone),
      safeCell(payload.standard),
      safeCell(payload.message),
    ]);

    // Email notification to the right regional SBS Globals desk
    var recipient = payload.recipient || "info@sbsglobals.com";
    var subject = "[SBS Globals Inquiry] " + (payload.company || payload.name);
    var body = [
      "New Inquiry Submitted on sbsglobals.vercel.app",
      "",
      "Office: " + (payload.office || ""),
      "Scope: " + (payload.standard || ""),
      "Name: " + (payload.name || ""),
      "Organization: " + (payload.company || ""),
      "Email: " + (payload.email || ""),
      "Phone / WhatsApp: " + (payload.phone || "Not provided"),
      "",
      "Project Notes:",
      payload.message || "",
    ].join("\n");

    MailApp.sendEmail({
      to: recipient,
      replyTo: payload.email || recipient,
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
