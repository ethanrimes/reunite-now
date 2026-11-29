export const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export function emailButton(url: string, label: string) {
  return `<a href="${escapeHtml(url)}" style="display:inline-block;background:#163d50;border:12px solid #163d50;border-left-width:20px;border-right-width:20px;border-radius:6px;color:#ffffff;font:700 16px Arial,sans-serif;text-decoration:none">${escapeHtml(label)} &rarr;</a>`;
}

export function emailLayout(
  category: string,
  title: string,
  preheader: string,
  body: string,
  footer: string,
) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f5f2ea;color:#193844;font:16px/1.55 Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #dedbd1;border-radius:10px;text-align:left">
<tr><td style="padding:18px 24px;background:#163d50;border-bottom:4px solid #e68e72;color:#ffffff;font:bold 24px Georgia,serif">Reunite Now</td></tr>
<tr><td style="padding:26px 24px">
<p style="margin:0 0 8px;color:#78503c;font:bold 12px Arial,sans-serif;letter-spacing:1.5px">${escapeHtml(category)}</p>
<h1 style="margin:0 0 16px;color:#163d50;font:bold 30px/1.15 Georgia,serif">${escapeHtml(title)}</h1>
${body}</td></tr>
<tr><td style="padding:16px 24px;background:#f9f8f3;border-top:1px solid #dedbd1;color:#4b6067;font-size:13px">${escapeHtml(footer)}</td></tr>
</table></td></tr></table></body></html>`;
}
