/*
enum Issuer {
  VISA = 'VISA',
  AMEX = 'AMEX',
  Mastercard = 'Mastercard',
  Discover = 'Discover',
  Unknown = 'Unknown',
}
*/

import { Issuer } from "./preloaded";

export const getIssuer = (cardNumber: number): string =>
  /^4(\d{12}|\d{15})$/.test(String(cardNumber))
    ? "VISA"
    : /^3[47]\d{13}$/.test(String(cardNumber))
      ? "AMEX"
      : /^5[1-5]\d{14}$/.test(String(cardNumber))
        ? "Mastercard"
        : /^6011\d{12}$/.test(String(cardNumber))
          ? "Discover"
          : "Unknown";
