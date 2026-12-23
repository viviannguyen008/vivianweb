// Receipt-style emails (thermal paper look) used for every order.
// receiptEmail() returns { text, html } to spread into sendEmail().
import { site } from "@/lib/config";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function money(n) {
  return "$" + Number(n || 0).toFixed(2);
}

// Emails need full https:// image links.
export function absUrl(u) {
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.viviansvisuals.org").replace(/\/$/, "");
  return base + (u.charAt(0) === "/" ? u : "/" + u);
}

// opts: { title, buyerName, orderNo, lines:[{qty,name,price?}], total,
//         images:[{url,caption?}], note, paidLabel, link:{url,label} }
export function receiptEmail(opts) {
  const o = opts || {};
  const title = o.title || "RECEIPT";
  const lines = o.lines || [];
  const note = o.note || "Vivian will pack it up and ship it to you soon.";
  const paidLabel = o.paidLabel || "PAID BY CARD";
  const link = o.link || null;
  const pics = (o.images || [])
    .filter(function (i) { return i && i.url; })
    .map(function (i) { return { url: absUrl(i.url), caption: i.caption || "" }; });

  const tz = "America/Chicago";
  const now = new Date();
  const date = now
    .toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", timeZone: tz })
    .replace(/\//g, "-");
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });

  // ---------- plain-text version ----------
  const W = 34;
  const stars = "*".repeat(W);
  const dash = "-".repeat(W);
  function row(l, r) {
    const gap = Math.max(1, W - l.length - r.length);
    return l + " ".repeat(gap) + r;
  }
  function center(s) {
    return " ".repeat(Math.max(0, Math.floor((W - s.length) / 2))) + s;
  }
  const left = o.orderNo ? "Order #" + o.orderNo : String(site.brand).slice(0, 16);
  const textRows = [stars, center(title), stars, row(left, date + " " + time), dash];
  lines.forEach(function (l) {
    const name = (String(l.qty || 1) + " x " + String(l.name || "Item")).slice(0, 24);
    textRows.push(row(name, l.price != null ? money(l.price) : ""));
  });
  textRows.push(dash);
  textRows.push(row("TOTAL AMOUNT", money(o.total)));
  textRows.push(paidLabel);
  textRows.push(dash);
  textRows.push(center("THANK YOU!"));
  textRows.push("");
  pics.forEach(function (p) {
    textRows.push((p.caption ? p.caption + ": " : "") + p.url);
  });
  if (link) textRows.push("", link.label + ": " + link.url);
  textRows.push("", note, "- " + site.artistName);
  const text = "Hi " + (o.buyerName || "there") + ",\n\n" + textRows.join("\n");

  // ---------- html version ----------
  const mono = "font-family:'Courier New',Courier,monospace;color:#222;";
  const starLine =
    '<div style="' + mono + 'font-size:15px;margin:0 14px;overflow:hidden;white-space:nowrap;line-height:1.3">' +
    "*".repeat(60) + "</div>";
  const dashLine = '<div style="border-top:2px dashed #333;margin:10px 14px"></div>';
  function pair(l, r, size, bold) {
    const b = bold ? "font-weight:bold;" : "";
    return (
      '<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>' +
      '<td style="' + mono + "font-size:" + size + "px;padding:3px 0 3px 14px;" + b + '">' + l + "</td>" +
      '<td align="right" style="' + mono + "font-size:" + size + "px;padding:3px 14px 3px 0;white-space:nowrap;" + b + '">' + r + "</td>" +
      "</tr></table>"
    );
  }
  const itemRows = lines
    .map(function (l) {
      return pair(
        esc(l.qty || 1) + " x&nbsp; " + esc(l.name || "Item"),
        l.price != null ? esc(money(l.price)) : "",
        15,
        false
      );
    })
    .join("");
  const picW = pics.length > 1 ? 120 : 280;
  const picHtml = pics.length
    ? '<div style="text-align:center;padding:8px 14px 2px">' +
      pics
        .map(function (p) {
          return (
            '<div style="display:inline-block;margin:4px;vertical-align:top;max-width:' + picW + 'px">' +
            '<img src="' + esc(p.url) + '" alt="' + esc(p.caption || "Your art") + '" width="' + picW +
            '" style="display:block;max-width:100%;height:auto;border:1px solid #ddd"/>' +
            (p.caption
              ? '<div style="' + mono + 'font-size:11px;color:#555;margin-top:3px">' + esc(p.caption) + "</div>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    : "";
  const linkHtml = link
    ? '<div style="text-align:center;padding:10px 14px"><a href="' + esc(link.url) + '" style="' + mono +
      'font-size:14px;color:#222;border:2px solid #222;padding:8px 14px;text-decoration:none;display:inline-block">' +
      esc(link.label) + "</a></div>"
    : "";
  const html =
    '<div style="background:#e6e7ec;padding:24px 8px">' +
    '<div style="max-width:380px;margin:auto;background:#fff;padding:16px 0 22px;box-shadow:0 2px 8px rgba(0,0,0,.2)">' +
    starLine +
    '<div style="' + mono + 'font-size:22px;text-align:center;padding:3px 0">' + esc(title) + "</div>" +
    starLine +
    pair(esc(left), esc(date) + "&nbsp;&nbsp;" + esc(time), 13, false) +
    dashLine +
    itemRows +
    dashLine +
    pair("TOTAL AMOUNT", esc(money(o.total)), 16, true) +
    pair(esc(paidLabel), "", 13, false) +
    dashLine +
    '<div style="' + mono + 'font-size:17px;text-align:center;overflow:hidden;white-space:nowrap">' +
    "*".repeat(8) + "THANK YOU!" + "*".repeat(8) + "</div>" +
    picHtml +
    linkHtml +
    '<p style="' + mono + 'font-size:13px;color:#555;text-align:center;padding:6px 18px 0;margin:8px 0 0">Hi ' +
    esc(o.buyerName || "there") + "! " + esc(note) + " <span style=color:#000>&#10084;&#65038;</span><br/>&mdash; " + esc(site.artistName) + "</p>" +
    "</div></div>";

  return { text: text, html: html };
}
