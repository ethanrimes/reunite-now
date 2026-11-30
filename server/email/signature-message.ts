import { emailButton, emailLayout, emailSignOff } from "./layout";

export const signatureSubject =
  "Your Reunite Now petition signature is confirmed";

export function signatureMessage(appUrl: string) {
  const title = "Thank you for signing.";
  const confirmation =
    "Your signature has been added to the Reunite Now petition for transparent U.S. visa processing.";
  const url = new URL("/coverage", appUrl).href;
  return {
    text: [
      title,
      confirmation,
      `See the signature map: ${url}`,
      emailSignOff,
    ].join("\n\n"),
    html: emailLayout(
      "PETITION CONFIRMATION",
      title,
      "Your petition signature has been recorded.",
      `<p>${confirmation}</p><p style="margin:24px 0 4px">${emailButton(url, "See the signature map")}</p>`,
    ),
  };
}
