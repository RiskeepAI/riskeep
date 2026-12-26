/* Suscripciones: «Próximamente» mientras esté en false.
   Al ponerlo en true vuelven los botones de pago de la portada, del panel de
   cliente y del login, y /api/checkout acepta pagos. Antes de abrir, revisar
   que los precios de lib/stripe.ts, translations.ts, components/noche/textos.ts y
   DatosEstructurados.tsx coinciden con los de Stripe. */
export const SUBSCRIPTIONS_OPEN: boolean = false
