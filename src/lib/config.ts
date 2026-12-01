export const CONFIG = {
  brand: 'GLITCH STORE',
  tagline: 'YOUR NEXT GAME STARTS HERE.',
  whatsappNumber: '201000000000', // Configure your WhatsApp business number here (international format, no +)
  currency: 'USD',
  currencySymbol: '$',
  supportEmail: 'support@glitchstore.demo',
  social: {
    facebook: 'https://facebook.com/glitchstore',
    instagram: 'https://instagram.com/glitchstore',
    whatsapp: 'https://wa.me/201000000000',
  },
} as const;

export const STORAGE_KEYS = {
  cart: 'glitch_cart',
  lang: 'glitch_lang',
  orders: 'glitch_orders',
  products: 'glitch_products',
  admin: 'glitch_admin',
} as const;
