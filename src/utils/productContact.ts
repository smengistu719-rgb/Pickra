import { DirectProduct } from '../types';

export interface ProductContactAction {
  url: string;
  type: 'telegram' | 'whatsapp' | 'email';
  label: string;
  displayAddress: string;
}

export function buildProductContactAction(
  product: DirectProduct
): ProductContactAction | null {
  const channel = product.contactChannel;
  if (!channel || channel === 'cart') return null;

  const title = product.title || 'Product';
  const price = (product.priceCents / 100).toFixed(2);

  if (channel === 'telegram') {
    let username = (product.contactTelegram || '').trim();
    if (!username) return null;
    const displayAddress = username.startsWith('@') ? username : `@${username}`;
    username = username.replace(/^@/, '').replace(/^https?:\/\/t\.me\//, '');
    const text = encodeURIComponent(
      `Hello! I'm interested in purchasing "${title}" ($${price}) listed on Pickras Store.`
    );
    return {
      url: `https://t.me/${username}?text=${text}`,
      type: 'telegram',
      label: 'Buy via Telegram',
      displayAddress,
    };
  }

  if (channel === 'whatsapp') {
    let phone = (product.contactWhatsApp || '').trim();
    if (!phone) return null;
    const displayAddress = phone;
    phone = phone.replace(/^https?:\/\/wa\.me\//, '').replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello! I'm interested in purchasing "${title}" ($${price}) listed on Pickras Store.`
    );
    return {
      url: `https://wa.me/${phone}?text=${text}`,
      type: 'whatsapp',
      label: 'Buy via WhatsApp',
      displayAddress,
    };
  }

  if (channel === 'email') {
    const email = (product.contactEmail || '').trim();
    if (!email) return null;
    const subject = encodeURIComponent(`Purchase Inquiry: ${title}`);
    const body = encodeURIComponent(
      `Hello ${product.sellerName},\n\nI want to purchase "${title}" ($${price}) from your Pickras store listing.\n\nSKU: ${product.sku}\nDelivery: ${product.deliveryNote}\n\nPlease reply with ordering and payment instructions.`
    );
    return {
      url: `mailto:${email}?subject=${subject}&body=${body}`,
      type: 'email',
      label: 'Contact Seller to Buy',
      displayAddress: email,
    };
  }

  return null;
}
