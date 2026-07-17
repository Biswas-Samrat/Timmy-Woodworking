import nodemailer from 'nodemailer';

const createTransporter = () => nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: String(process.env.SMTP_SECURE) === 'true',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

const canSend = () => process.env.SMTP_USER && !process.env.SMTP_USER.includes('<YOUR_') && process.env.SMTP_PASS;

const shell = (title, body) => `
  <div style="font-family:Inter,Arial,sans-serif;background:#fbfaf7;padding:32px;color:#271a12">
    <div style="max-width:640px;margin:auto;background:#fff;border:1px solid #eadfd1;border-radius:12px;overflow:hidden">
      <div style="background:#7a4a28;color:white;padding:24px"><h1 style="margin:0;font-size:24px">${title}</h1></div>
      <div style="padding:28px;line-height:1.7">${body}</div>
      <div style="padding:18px 28px;background:#f5eee6;font-size:13px">Timmy's Woodworking - handcrafted with care.</div>
    </div>
  </div>`;

export const sendOrderEmails = async (order, customer) => {
  if (!canSend()) {
    console.warn('SMTP is not configured. Skipping order emails.');
    return;
  }
  const transporter = createTransporter();
  const items = order.items.map((item) => `<li>${item.name} x ${item.quantity} - $${item.price.toFixed(2)}</li>`).join('');
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: customer.email,
    subject: `Order confirmed ${order.orderNumber}`,
    html: shell('Order Confirmed', `<p>Hi ${customer.firstName}, thank you for your order.</p><ul>${items}</ul><p><strong>Total:</strong> $${order.total.toFixed(2)}</p>`)
  });
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `New order ${order.orderNumber}`,
    html: shell('New Order Received', `<p>${customer.firstName} ${customer.lastName} placed a new order.</p><ul>${items}</ul><p><strong>Total:</strong> $${order.total.toFixed(2)}</p>`)
  });
};
