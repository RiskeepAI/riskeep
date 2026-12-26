/* Resultados del backtest de «Tendencia 4h», copiados de ARIA 9.4.2
   (models/strategy_catalog.py · TREND_BACKTEST y README): histórico completo,
   con comisiones, deslizamiento y funding. Sustituyen a los de octubre de 2026
   (253 operaciones, +0,31R), calculados con una descarga que perdía el 43 % de las velas.

   Son resultados SIMULADOS: en la web van siempre con su aviso. Si ARIA cambia
   estas cifras, hay que copiarlas aquí y en los textos que las citan
   (preguntas frecuentes, mercados de ariaPage.ts y portada). */
export const BACKTEST = {
  from:            '2020-07-13',
  to:              '2026-11-23',
  symbols:         10,
  trades:          1531,
  winRate:         33.8,   // % de operaciones ganadoras
  winLoss:         2.5,    // ganadora media frente a perdedora media
  expectancyR:     0.18,   // resultado medio por operación, en R
  profitFactor:    1.23,
  maxDrawdownR:    65.2,   // en orden de fechas, todos los mercados a la vez
  maxConsecLosses: 23,
  trainR:          0.171,  // 60 % inicial
  testR:           0.192,  // 40 % final, no visto
} as const
