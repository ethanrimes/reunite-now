// Inline the site's colors and font fallback: many mail clients strip stylesheets.
export const emailTheme = {
  ink: "#1c1c1c",
  muted: "#6a6a64",
  line: "#e3e2dc",
  cream: "#f4f3f0",
  accent: "#8f2d22",
  font: "'Instrument Sans',Arial,sans-serif",
};

export const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export const emailLogoId = "email-logo@visatransparencypetition.org";
export const emailSignOff = "— Ethan at the Visa Transparency Petition";

export function emailButton(url: string, label: string) {
  return `<a href="${escapeHtml(url)}" style="display:inline-block;background:${emailTheme.accent};border:14px solid ${emailTheme.accent};border-left-width:22px;border-right-width:22px;border-radius:6px;color:#ffffff;font:600 16px/1.2 ${emailTheme.font};text-decoration:none">${escapeHtml(label)}</a>`;
}

export function emailLayout(
  category: string,
  title: string,
  preheader: string,
  body: string,
  footer?: string,
) {
  const { ink, muted, line, cream, accent, font } = emailTheme;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:${cream};color:${ink};font:16px/1.6 ${font}">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${cream}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:560px;border:1px solid ${line};border-radius:10px;text-align:left">
<tr><td dir="ltr" style="padding:18px 24px;border-bottom:1px solid ${line}"><img src="cid:${emailLogoId}" alt="Reunite Now" width="177" height="41" style="display:block;border:0;color:${ink};font:600 24px/1.2 ${font}"></td></tr>
<tr><td style="padding:26px 24px;color:${ink};font:16px/1.6 ${font}">
<p style="margin:0 0 8px;color:${accent};font:600 12px ${font};letter-spacing:0.5px">${escapeHtml(category)}</p>
<h1 style="margin:0 0 16px;color:${ink};font:600 32px/1.12 ${font};letter-spacing:-1px">${escapeHtml(title)}</h1>
${body}
<p style="margin:24px 0 0;color:${ink};font:16px/1.5 ${font}">${escapeHtml(emailSignOff)}</p></td></tr>
${footer ? `<tr><td style="padding:16px 24px;background:${cream};border-top:1px solid ${line};color:${muted};font:13px/1.5 ${font}">${escapeHtml(footer)}</td></tr>` : ""}
</table></td></tr></table></body></html>`;
}
