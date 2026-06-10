/* ═══════════════════════════════════════════════════════════
   TITAN MODE — Order Confirmation Email Builder
   Drop this into your js/ folder and call buildOrderEmail()
   from inside placeOrder() after a successful Formspree POST.
═══════════════════════════════════════════════════════════ */

/**
 * Generates a full HTML email string for an order confirmation.
 *
 * @param {Object} order
 * @param {string}   order.id          - Order ID (e.g. "TM-20251201-001")
 * @param {string}   order.name        - Customer full name
 * @param {string}   order.phone       - Customer phone
 * @param {string}   order.address     - Delivery address
 * @param {string}   order.payment     - Payment method
 * @param {string}   order.date        - Order date string
 * @param {Array}    order.items       - Array of cart items
 * @param {number}   order.total       - Total price in BDT (number)
 * @param {string}   [order.promoCode] - Promo code used (optional)
 * @param {number}   [order.promoDiscount] - Discount amount (optional)
 *
 * Each item in order.items:
 * @param {string} item.name   - Product name
 * @param {string} item.size   - Size (or empty string)
 * @param {number} item.qty    - Quantity
 * @param {number} item.price  - Unit price
 *
 * @returns {string} Full HTML email string
 */
function buildOrderEmail(order) {
  const {
    id          = generateOrderId(),
    name        = '',
    phone       = '',
    address     = '',
    payment     = 'Cash on Delivery',
    date        = new Date().toLocaleDateString('en-BD', { year:'numeric', month:'long', day:'numeric' }),
    items       = [],
    total       = 0,
    promoCode   = '',
    promoDiscount = 0,
  } = order;

  // Build item rows HTML
  const itemRowsHTML = items.map(item => `
    <tr>
      <td colspan="2" style="padding:10px 18px; border-bottom:1px solid rgba(200,210,220,0.07);">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td>
              <p style="font-family:'Barlow Condensed',Arial,sans-serif; font-size:15px; font-weight:700; color:#e4e8f0; text-transform:uppercase; letter-spacing:0.5px; margin:0 0 2px 0;">${escHtml(item.name)}</p>
              <p style="font-size:11px; color:#6e7580; margin:0;">${item.size ? 'Size: ' + escHtml(item.size) + ' &nbsp;·&nbsp; ' : ''}Qty: ${item.qty}</p>
            </td>
            <td style="text-align:right; white-space:nowrap; vertical-align:top; padding-left:10px;">
              <span style="font-family:'Barlow Condensed',Arial,sans-serif; font-size:17px; font-weight:700; color:#c8d0dc;">৳${(item.price * item.qty).toLocaleString()}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>`).join('');

  // Promo section — only shown if a code was used
  const promoHTML = promoCode ? `
    <tr>
      <td style="padding: 20px 40px 0;">
        <table width="100%" cellpadding="0" cellspacing="0" style="border:1.5px dashed rgba(200,210,220,0.2); border-radius:4px; padding:14px 18px; background:rgba(200,210,220,0.03);">
          <tr>
            <td>
              <p style="font-size:10px; color:#6e7580; letter-spacing:2px; text-transform:uppercase; margin:0 0 3px 0;">Promo Code Applied</p>
              <p style="font-family:'Barlow Condensed',Arial,sans-serif; font-size:20px; font-weight:900; color:#c8d0dc; letter-spacing:4px; margin:0;">${escHtml(promoCode)}</p>
            </td>
            <td style="text-align:right; white-space:nowrap;">
              <span style="font-family:'Barlow Condensed',Arial,sans-serif; font-size:16px; font-weight:700; color:#4ade80;">−৳${promoDiscount.toLocaleString()}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Order Confirmed — TITAN MODE</title>
</head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:'Barlow',Arial,sans-serif;-webkit-font-smoothing:antialiased;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 16px;">
<tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#111111;border:1px solid rgba(200,210,220,0.15);border-radius:6px;overflow:hidden;">

  <!-- HEADER -->
  <tr>
    <td style="background:linear-gradient(135deg,#090909 0%,#0d1115 60%,#0e1318 100%);padding:48px 40px;text-align:center;border-bottom:1px solid rgba(200,210,220,0.12);">
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
        <tr><td style="padding:0 40px;"><div style="height:1px;background:linear-gradient(to right,transparent,rgba(200,210,220,0.4),transparent);"></div></td></tr>
      </table>
      <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:44px;font-weight:900;letter-spacing:10px;color:#e4e8f0;text-transform:uppercase;line-height:1;margin:0 0 8px 0;">TITAN<span style="-webkit-text-stroke:1.5px #c8d0dc;color:transparent;">MODE</span></p>
      <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:11px;font-weight:600;letter-spacing:6px;color:#6e7580;text-transform:uppercase;margin:0 0 24px 0;">Engineered for Dominance</p>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:0 60px;"><div style="height:1px;background:linear-gradient(to right,transparent,rgba(200,210,220,0.3),transparent);"></div></td></tr>
      </table>
    </td>
  </tr>

  <!-- SUCCESS BADGE -->
  <tr>
    <td style="padding:36px 40px 0;text-align:center;">
      <table cellpadding="0" cellspacing="0" style="margin:0 auto 20px;">
        <tr>
          <td style="background:rgba(74,222,128,0.1);border:1px solid rgba(74,222,128,0.3);border-radius:50px;padding:8px 22px;">
            <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:3px;color:#4ade80;text-transform:uppercase;">&#9679; Order Confirmed</span>
          </td>
        </tr>
      </table>
      <h1 style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:36px;font-weight:900;letter-spacing:-0.5px;color:#e4e8f0;text-transform:uppercase;line-height:1.05;margin:0 0 12px 0;">Your Order is<br>Placed!</h1>
      <p style="font-size:14px;color:#6e7580;line-height:1.7;max-width:380px;margin:0 auto;">Thank you, <strong style="color:#c8d0dc;">${escHtml(name)}</strong>! We've received your order and will contact you shortly to confirm delivery.</p>
    </td>
  </tr>

  <!-- DIVIDER -->
  <tr><td style="padding:32px 40px 0;"><div style="height:1px;background:rgba(200,210,220,0.1);"></div></td></tr>

  <!-- ORDER DETAILS -->
  <tr>
    <td style="padding:28px 40px 0;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border:1px solid rgba(200,210,220,0.12);border-radius:4px;overflow:hidden;">

        <tr>
          <td style="padding:14px 18px;border-bottom:1px solid rgba(200,210,220,0.1);">
            <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:#6e7580;text-transform:uppercase;">Order Summary</span>
          </td>
          <td style="padding:14px 18px;border-bottom:1px solid rgba(200,210,220,0.1);text-align:right;">
            <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;color:#6e7580;text-transform:uppercase;">#${escHtml(id)}</span>
          </td>
        </tr>

        <tr>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);"><span style="font-size:11px;color:#6e7580;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Name</span></td>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);text-align:right;"><span style="font-size:13px;color:#e4e8f0;font-weight:500;">${escHtml(name)}</span></td>
        </tr>
        <tr>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);"><span style="font-size:11px;color:#6e7580;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Phone</span></td>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);text-align:right;"><span style="font-size:13px;color:#e4e8f0;font-weight:500;">${escHtml(phone)}</span></td>
        </tr>
        <tr>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);"><span style="font-size:11px;color:#6e7580;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Address</span></td>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);text-align:right;"><span style="font-size:13px;color:#e4e8f0;font-weight:500;">${escHtml(address)}</span></td>
        </tr>
        <tr>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);"><span style="font-size:11px;color:#6e7580;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Payment</span></td>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);text-align:right;"><span style="font-size:13px;color:#e4e8f0;font-weight:500;">${escHtml(payment)}</span></td>
        </tr>
        <tr>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);"><span style="font-size:11px;color:#6e7580;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Date</span></td>
          <td style="padding:12px 18px;border-bottom:1px solid rgba(200,210,220,0.07);text-align:right;"><span style="font-size:13px;color:#e4e8f0;font-weight:500;">${escHtml(date)}</span></td>
        </tr>

        <!-- Items Header -->
        <tr>
          <td colspan="2" style="padding:14px 18px 8px;border-bottom:1px solid rgba(200,210,220,0.1);">
            <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:#6e7580;text-transform:uppercase;">Items Ordered</span>
          </td>
        </tr>

        ${itemRowsHTML}

        <!-- Total -->
        <tr>
          <td style="padding:16px 18px;"><span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:2px;color:#6e7580;text-transform:uppercase;">Total</span></td>
          <td style="padding:16px 18px;text-align:right;">
            <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:22px;font-weight:900;color:#c8d0dc;">৳${total.toLocaleString()}</span>
            <span style="font-size:11px;color:#6e7580;margin-left:4px;">+ Delivery</span>
          </td>
        </tr>

      </table>
    </td>
  </tr>

  ${promoHTML}

  <!-- DIVIDER -->
  <tr><td style="padding:28px 40px 0;"><div style="height:1px;background:rgba(200,210,220,0.1);"></div></td></tr>

  <!-- WHAT'S NEXT -->
  <tr>
    <td style="padding:28px 40px 0;">
      <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:3px;color:#6e7580;text-transform:uppercase;margin:0 0 18px 0;">What Happens Next</p>
      ${['Order Confirmation|We\'ll call or WhatsApp you at ' + phone + ' to confirm your order.', 'Processing|Your order is packed and handed to our delivery partner within 1–2 business days.', 'Delivery|Delivered to ' + address + '. Pay on delivery if Cash on Delivery was selected.'].map((step, i) => {
        const [title, desc] = step.split('|');
        return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:14px;">
          <tr>
            <td style="width:36px;vertical-align:top;">
              <div style="width:28px;height:28px;background:rgba(200,210,220,0.1);border:1px solid rgba(200,210,220,0.2);border-radius:50%;text-align:center;line-height:28px;">
                <span style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:13px;font-weight:700;color:#c8d0dc;">${i + 1}</span>
              </div>
            </td>
            <td style="padding-left:12px;vertical-align:middle;">
              <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:15px;font-weight:700;color:#e4e8f0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 2px 0;">${title}</p>
              <p style="font-size:12px;color:#6e7580;line-height:1.5;margin:0;">${escHtml(desc)}</p>
            </td>
          </tr>
        </table>`;
      }).join('')}
    </td>
  </tr>

  <!-- DIVIDER -->
  <tr><td style="padding:28px 40px 0;"><div style="height:1px;background:rgba(200,210,220,0.1);"></div></td></tr>

  <!-- CTA -->
  <tr>
    <td style="padding:28px 40px 0;text-align:center;">
      <p style="font-size:13px;color:#6e7580;margin:0 0 18px 0;line-height:1.6;">Questions about your order? We're here to help.</p>
      <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
        <tr>
          <td style="background:#c8d0dc;border-radius:2px;padding:13px 32px;">
            <a href="https://wa.me/880XXXXXXXXXX" style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:3px;color:#0a0a0a;text-transform:uppercase;text-decoration:none;white-space:nowrap;">Contact Us on WhatsApp &#8594;</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- SOCIALS -->
  <tr>
    <td style="padding:28px 40px 0;text-align:center;">
      <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:10px;font-weight:600;letter-spacing:3px;color:#6e7580;text-transform:uppercase;margin:0 0 14px 0;">Follow Us</p>
      <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
        <tr>
          <td style="padding:0 6px;"><a href="#" style="display:inline-block;width:34px;height:34px;border:1px solid rgba(200,210,220,0.18);border-radius:3px;text-align:center;line-height:34px;font-family:'Barlow Condensed',Arial,sans-serif;font-size:12px;font-weight:700;color:#6e7580;text-decoration:none;">IG</a></td>
          <td style="padding:0 6px;"><a href="#" style="display:inline-block;width:34px;height:34px;border:1px solid rgba(200,210,220,0.18);border-radius:3px;text-align:center;line-height:34px;font-family:'Barlow Condensed',Arial,sans-serif;font-size:12px;font-weight:700;color:#6e7580;text-decoration:none;">YT</a></td>
          <td style="padding:0 6px;"><a href="#" style="display:inline-block;width:34px;height:34px;border:1px solid rgba(200,210,220,0.18);border-radius:3px;text-align:center;line-height:34px;font-family:'Barlow Condensed',Arial,sans-serif;font-size:12px;font-weight:700;color:#6e7580;text-decoration:none;">FB</a></td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- FOOTER -->
  <tr>
    <td style="padding:28px 40px 36px;">
      <div style="height:1px;background:rgba(200,210,220,0.1);margin-bottom:24px;"></div>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <p style="font-family:'Barlow Condensed',Arial,sans-serif;font-size:16px;font-weight:900;letter-spacing:4px;color:#c8d0dc;text-transform:uppercase;margin:0 0 4px 0;">TITAN MODE</p>
            <p style="font-size:11px;color:#6e7580;line-height:1.6;margin:0;">Premium gym gear for powerlifters across Bangladesh.</p>
          </td>
          <td style="text-align:right;vertical-align:top;">
            <p style="font-size:10px;color:#6e7580;line-height:1.8;margin:0;">&#169; 2025 TITAN MODE<br>All rights reserved</p>
          </td>
        </tr>
      </table>
      <p style="font-size:10px;color:rgba(110,117,128,0.5);margin:16px 0 0 0;line-height:1.6;">You're receiving this email because you placed an order on TITAN MODE. If you didn't place this order, please contact us immediately.</p>
    </td>
  </tr>

</table>
</td></tr>
</table>

</body>
</html>`;
}

// ── Helpers ──

/** Escape HTML special chars to prevent XSS in email */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Generate a simple order ID */
function generateOrderId() {
  const d = new Date();
  const date = d.getFullYear().toString().slice(-2) +
    String(d.getMonth() + 1).padStart(2, '0') +
    String(d.getDate()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `TM-${date}-${rand}`;
}

/* ═══════════════════════════════════════════════════════════
   HOW TO USE IN app.js — inside your placeOrder() function:

   After a successful Formspree response (res.ok), add:

   const orderId = generateOrderId();
   const emailHTML = buildOrderEmail({
     id:            orderId,
     name:          document.getElementById('cName').value.trim(),
     phone:         document.getElementById('cPhone').value.trim(),
     address:       document.getElementById('cAddress').value.trim(),
     payment:       document.getElementById('cPayment').value,
     promoCode:     document.getElementById('cPromo').value.trim(),
     promoDiscount: document.getElementById('cPromo').value.trim() ? 100 : 0,
     items:         cart,   // your cart array
     total:         cart.reduce((s, x) => s + x.price * x.qty, 0),
   });

   // Send the HTML email via Formspree's email field:
   // Add  "message": emailHTML  to your existing Formspree POST body.
   // In your Formspree dashboard → set the email reply template to use {{message}}.

   // Or open a mailto: link as fallback:
   // window.location.href = `mailto:${customerEmail}?subject=Order Confirmed&body=${encodeURIComponent(emailHTML)}`;
═══════════════════════════════════════════════════════════ */
