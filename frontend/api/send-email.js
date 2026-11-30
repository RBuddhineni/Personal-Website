import nodemailer from "nodemailer";

const escapeHtml = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body || {};
  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!email || !message) {
    return res.status(400).json({ message: "Please fill in your email and a message." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  const user = (process.env.GMAIL_USER || "").trim();
  // Google displays app passwords with spaces ("abcd efgh ijkl mnop"); strip them.
  const pass = (process.env.GMAIL_PASS || "").replace(/\s+/g, "");

  if (!user || !pass) {
    console.error("Email failed: GMAIL_USER/GMAIL_PASS not configured");
    return res.status(500).json({ message: "Email service is not configured." });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: (process.env.CONTACT_TO || "").trim() || user,
      replyTo: name ? `"${name.replace(/"/g, "")}" <${email}>` : email,
      subject: `New message from ${name || "Visitor"}`,
      text: `From: ${name || "Visitor"} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name || "Visitor")} &lt;${escapeHtml(email)}&gt;</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });

    console.log("Email sent from:", email);
    return res.json({ message: "Message sent! I'll get back to you soon." });
  } catch (error) {
    console.error("Email failed:", error.code, error.responseCode, error.message);
    const message =
      error.code === "EAUTH"
        ? "Email service login failed (check the Gmail app password)."
        : "Failed to send email. Please try again later.";
    return res.status(500).json({ message });
  }
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
