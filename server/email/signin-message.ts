import { createHash, randomBytes } from "node:crypto";
import { maintainerEmail } from "../../shared/feedback";
import {
  emailButton,
  emailLayout,
  emailSignOff,
  emailTheme,
  escapeHtml,
} from "./layout";

export const signInSubject = "Your Reunite Now sign-in link";

const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const newSignInCode = () =>
  Array.from(randomBytes(20), (byte) => alphabet[byte % 32]).join("");

export function tokenFromCode(code: string) {
  const normalized = code
    .replace(/[\s-]/g, "")
    .toUpperCase()
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
  if (!/^[0-9A-HJKMNP-TV-Z]{20}$/.test(normalized)) return null;
  return createHash("sha256")
    .update("email-signin-v1:" + normalized)
    .digest("base64url");
}

export function signInMessage(url: string, manualUrl: string, code: string) {
  const grouped = code.match(/.{4}/g)!.join("-");
  const timing =
    "The link and code expire in 15 minutes. Use either one to sign in once.";
  const steps = [
    `Go to ${new URL(manualUrl).host} and select “Log in”.`,
    "Below “Email me a sign-in link”, select “Enter a sign-in code”.",
    "Paste the code below and select “Confirm sign-in”.",
  ];
  const fallback = "If the link doesn’t work, use this sign in code";
  const shortcut = "Open the code-entry page directly";
  const help = `Keep your link and code private. If you need help, contact ${maintainerEmail}.`;
  const ignore = "If you did not request this email, you can ignore it.";
  return {
    text: [
      "Open this link, then select “Confirm sign-in” on the page:",
      url,
      timing,
      fallback,
      steps.map((step, i) => `${i + 1}. ${step}`).join("\n"),
      grouped,
      `${shortcut}: ${manualUrl}`,
      help,
      emailSignOff,
      ignore,
    ].join("\n\n"),
    html: emailLayout(
      "SECURE SIGN-IN",
      "Sign in to Reunite Now",
      "Click the sign-in button, then confirm on the page that opens.",
      `<p>Click the button below, then select <strong>Confirm sign-in</strong> on the page that opens.</p>
<p style="margin:20px 0">${emailButton(url, "Sign in to Reunite Now")}</p>
<p style="font-size:14px">${timing}</p>
<h2 style="margin:24px 0 8px;padding-top:20px;border-top:1px solid ${emailTheme.line};font:600 19px/1.3 ${emailTheme.font}">${fallback}</h2>
<ol style="margin:0;padding-left:24px">${steps.map((step) => `<li style="margin:0 0 6px">${escapeHtml(step)}</li>`).join("")}</ol>
<p style="padding:14px;background:${emailTheme.cream};border-left:3px solid ${emailTheme.accent};font:bold 18px/1.5 Consolas,monospace;color:${emailTheme.ink}">${escapeHtml(grouped)}</p>
<p style="font-size:14px"><a style="color:${emailTheme.accent};text-decoration:underline" href="${escapeHtml(manualUrl)}">${shortcut}</a></p>
<p style="font-size:13px;color:${emailTheme.muted}">${escapeHtml(help)}</p>`,
      ignore,
    ),
  };
}
