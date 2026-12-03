import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export const sendLeadNotification = async (lead) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('SMTP not configured — skipping admin notification email');
    return;
  }

  const transporter = createTransporter();

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #00B7C7;">New Lead — This Magic Moment</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.name}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.phone}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.email}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Event Type:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.eventType}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Event Date:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.eventDate ? new Date(lead.eventDate).toLocaleDateString() : 'Not specified'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Location:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.eventLocation || 'Not specified'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Guest Count:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.guestCount || 'Not specified'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Services:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.interestedServices?.join(', ') || 'Not specified'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Heard About Us:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.hearAboutUs || 'Not specified'}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Message:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${lead.message || 'Not specified'}</td></tr>
      </table>
      <p style="margin-top: 20px; color: #666;">Submitted at ${new Date().toLocaleString()}</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `New Inquiry: ${lead.eventType} — ${lead.name}`,
    html,
  });
};

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** "Thank you" email to the person who filled in the website form. */
export const sendCustomerConfirmation = async (lead) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('SMTP not configured — skipping customer confirmation email');
    return;
  }

  const transporter = createTransporter();
  const name = escapeHtml(lead.name);
  const eventType = escapeHtml(lead.eventType);
  const eventDate = lead.eventDate
    ? new Date(lead.eventDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    : null;
  const replyTo = process.env.ADMIN_EMAIL || process.env.SMTP_USER;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937; line-height: 1.6;">
      <h2 style="color: #00B7C7; margin-bottom: 8px;">Thank you, ${name}!</h2>
      <p>We have received your inquiry for your <strong>${eventType}</strong>${eventDate ? ` on <strong>${eventDate}</strong>` : ''}, and we are excited to hear more about your celebration.</p>
      <p>DJ Adam will personally review your details and get back to you within 24 hours, usually the same day, to talk about availability and the right package for your event.</p>
      <p>Need an answer sooner? Call or text <a href="tel:+17328292344" style="color: #00B7C7;">732-829-2344</a>, or simply reply to this email.</p>
      <p>See recent events on Instagram: <a href="https://instagram.com/this_magic_moment_nj" style="color: #00B7C7;">@this_magic_moment_nj</a></p>
      <p style="color: #6b7280; margin-top: 24px;">The This Magic Moment Team<br>
      732-829-2344 | thismagicmomentllc@gmail.com<br>
      <a href="https://www.thismagicmomentnj.com" style="color: #6b7280;">www.thismagicmomentnj.com</a></p>
    </div>
  `;

  const text = [
    `Thank you, ${lead.name}!`,
    '',
    `We have received your inquiry for your ${lead.eventType}${eventDate ? ` on ${eventDate}` : ''}.`,
    'DJ Adam will get back to you within 24 hours, usually the same day.',
    'Need an answer sooner? Call or text 732-829-2344, or reply to this email.',
    '',
    'The This Magic Moment Team',
    'www.thismagicmomentnj.com',
  ].join('\n');

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: lead.email,
    replyTo,
    subject: 'We Received Your Inquiry | This Magic Moment',
    html,
    text,
  });
};
