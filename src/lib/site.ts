/**
 * Single source of truth for contact details and social links.
 * `whatsappNumber` feeds every WhatsApp button on the site and the lead form.
 */

/** International format, digits only, no "+" or spaces. */
export const whatsappNumber = '601156994406';

export const contactEmail = 'info@menhati.com';

/** Accounts confirmed by the owner on 2026-12-26. */
export const social = [
  { label: 'واتساب', labelEn: 'WhatsApp', icon: 'whatsapp', href: `https://wa.me/${whatsappNumber}` },
  { label: 'قناة واتساب', labelEn: 'WhatsApp channel', icon: 'channel', href: 'https://whatsapp.com/channel/0029VbCRa4B5a2427uSmCS0r' },
  { label: 'تيليجرام', labelEn: 'Telegram', icon: 'telegram', href: 'https://t.me/Menhatiofficial' },
  { label: 'إنستغرام', labelEn: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/minhati10' },
  { label: 'فيسبوك', labelEn: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/share/1HsgFffJst/' },
  { label: 'يوتيوب', labelEn: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@Menhati_official' },
] as const;

/** Build a wa.me link with a pre-filled Arabic message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Introduction video for the homepage: the part after `v=` in its YouTube link.
 * While empty, the video section doesn't appear.
 */
export const introVideo: string = '';
