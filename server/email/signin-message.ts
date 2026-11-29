import { createHash, randomBytes } from "node:crypto";
import { maintainerEmail } from "../../shared/feedback";
import { emailButton, emailLayout, escapeHtml } from "./layout";

export const signInSubject = "Your Reunite Now sign-in code";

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
  const fallback =
    "If the link doesn’t open or says its token is missing, enter this code on the sign-in page:";
  const help = `If the supplied link is missing #token= and you still need help, contact ${maintainerEmail}. Keep the link and code private.`;
  const ignore = "If you did not request this email, you can ignore it.";
  return {
    text: [
      "Sign in to Reunite Now:",
      url,
      timing,
      fallback,
      grouped,
      manualUrl,
      "You can also copy the full sign-in URL, including #token= and everything after it, into your browser.",
      help,
      ignore,
    ].join("\n\n"),
    html: emailLayout(
      "SECURE SIGN-IN",
      "Your one-time sign-in code",
      "Use the code or link to sign in within 15 minutes.",
      `<p>Enter this code on the sign-in page:</p>
<div style="padding:16px;background:#edf4f6;border-left:4px solid #347087;font:bold 19px/1.5 Consolas,monospace;color:#163d50">${escapeHtml(grouped)}</div>
<p>Prefer a link? ${timing}</p>
<p>${emailButton(url, "Sign in to Reunite Now")}</p>
<p style="font-size:14px">If the link doesn&rsquo;t open, <a style="color:#175675" href="${escapeHtml(manualUrl)}">enter the code</a> or copy the full sign-in URL into your browser:</p>
<p style="font-size:13px;overflow-wrap:anywhere;word-break:break-all">${escapeHtml(url)}</p>
<p style="font-size:13px">${escapeHtml(help)}</p>`,
      ignore,
    ),
  };
}
