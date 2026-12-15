import type { ContactInput, ContactResult } from "./contact";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_sheets/v4";

// The ID of the Google Sheet that receives contact messages: the part of its link
// between /d/ and the next slash.
const CONTACT_SHEET_ID = "13qyiVH2W1_n_M7pIyCH25rRkca1azuJuZNOJKlUhu-I";

export async function appendContactMessage(input: ContactInput): Promise<ContactResult> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const sheetsKey = process.env["GOOGLE_SHEETS_API_KEY"];
  if (!CONTACT_SHEET_ID || !lovableKey || !sheetsKey) {
    console.error("Contact form: Google Sheet is not configured");
    return { ok: false, reason: "not_configured" };
  }

  // RAW keeps visitor text as plain text, so nothing typed can run as a formula.
  const response = await fetch(
    `${GATEWAY_URL}/spreadsheets/${CONTACT_SHEET_ID}/values/A:E:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": sheetsKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        values: [[new Date().toISOString(), input.name, input.email, input.subject, input.message]],
      }),
    },
  );

  if (!response.ok) {
    console.error(`Contact form: Google Sheets request failed [${response.status}]: ${await response.text()}`);
    return { ok: false, reason: "failed" };
  }
  return { ok: true };
}
