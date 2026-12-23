/* Suscripciones: «Próximamente» mientras esté en false.
   Al ponerlo en true vuelven los botones de pago de la portada, del panel de
   cliente y del login, y /api/checkout acepta pagos. Antes de abrir, revisar
   que los precios de lib/stripe.ts, translations.ts y Pricing.tsx coinciden. */
export const SUBSCRIPTIONS_OPEN: boolean = false
