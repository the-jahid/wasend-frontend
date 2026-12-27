import { parsePhoneNumberFromString, validatePhoneNumberLength, type CountryCode } from "libphonenumber-js";

export type PhoneCountry = {
  code: string;
  name: string;
  /** The country code without the plus sign, such as "44". */
  dial: string;
  /** False for places that share a bigger country's code, such as Jersey with +44. */
  main: boolean;
  /** What people dial first at home and leave out on WhatsApp, usually "0". */
  trunk: string;
  /** A made-up mobile number as people there write it, and as WhatsApp needs it. */
  local: string;
  international: string;
};

export type ReadNumber = {
  /** For links: the country code and number, digits only. Empty until the number could work. */
  digits: string;
  /** For contacts: with a plus sign and spaces. */
  international: string;
  country: string | null;
  /** Shown under the box while something looks wrong. */
  problem: string;
};

/** WhatsApp's own rule for Mexico: a 1 goes after +52. See faq.whatsapp.com/1294841057948784 */
export function forWhatsApp(number: { country?: string; countryCallingCode: string; nationalNumber: string; formatInternational: () => string }) {
  if (number.country === "MX" && number.nationalNumber.length === 10) {
    return { digits: `521${number.nationalNumber}`, international: number.formatInternational().replace("+52 ", "+52 1 ") };
  }
  return { digits: `${number.countryCallingCode}${number.nationalNumber}`, international: number.formatInternational() };
}

/** People paste Mexican numbers with that 1 already in, which number libraries reject. */
export const tidyNumber = (text: string) =>
  text.normalize("NFKC").replace(/[\u200e\u200f\u202a-\u202e]/g, "").trim().replace(/^(\+|00)?[\s.-]*52[\s.-]*1[\s.-]*((?:\d[\s().-]*){10})$/, "+52$2");

export function readNumber(text: string, country: string): ReadNumber {
  const input = tidyNumber(text);
  const nothing: ReadNumber = { digits: "", international: "", country: null, problem: "" };
  if (!input) return nothing;
  if (/[a-z]/i.test(input)) return { ...nothing, problem: "This has letters in it. Type only the phone number." };
  // "00" is how many countries dial abroad, and means the same as a plus sign.
  const number = parsePhoneNumberFromString(input.replace(/^00/, "+"), country as CountryCode);
  const length = validatePhoneNumberLength(input.replace(/^00/, "+"), country as CountryCode);
  if (length === "INVALID_COUNTRY") return { ...nothing, problem: "No country uses this code. Check the digits after the plus sign." };
  if (!number || length === "TOO_SHORT" || length === "NOT_A_NUMBER") return { ...nothing, problem: "This number is too short." };
  if (length === "TOO_LONG") return { ...nothing, problem: "This number has too many digits." };
  return {
    ...forWhatsApp(number),
    country: number.country ?? null,
    problem: number.isValid() ? "" : "This doesn’t look like a number in use. Check it before you share it.",
  };
}

export const chatLink = (digits: string, text = "") => `https://wa.me/${digits}${text.trim() ? `?text=${encodeURIComponent(text.trim())}` : ""}`;
