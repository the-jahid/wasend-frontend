import { parsePhoneNumberFromString, validatePhoneNumberLength, type CountryCode } from "libphonenumber-js/max";
import { forWhatsApp, tidyNumber } from "./phone";

export type CheckedNumber = {
  input: string;
  status: "good" | "check" | "bad" | "repeat";
  digits: string;
  international: string;
  country: string;
  note: string;
};

const TYPES: Record<string, string> = {
  MOBILE: "Mobile",
  FIXED_LINE_OR_MOBILE: "Mobile or landline",
  FIXED_LINE: "Landline, which only WhatsApp Business can use",
  VOIP: "Internet number",
  TOLL_FREE: "Free-to-call number, rarely on WhatsApp",
  PREMIUM_RATE: "Premium-rate number, not on WhatsApp",
  SHARED_COST: "Shared-cost number, rarely on WhatsApp",
  UAN: "Company number",
  PERSONAL_NUMBER: "Personal number",
};
/** Kinds a person is unlikely to have WhatsApp on. */
const UNLIKELY = new Set(["FIXED_LINE", "TOLL_FREE", "PREMIUM_RATE", "SHARED_COST"]);

/** One number per line, or separated by commas, semicolons or tabs, as they come out of a spreadsheet. */
export const splitNumbers = (text: string) => text.split(/[\n\r,;\t]+/).map((part) => part.trim()).filter(Boolean);

export function checkNumbers(inputs: string[], country: string): CheckedNumber[] {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const seen = new Set<string>();
  return inputs.map((input) => {
    const text = tidyNumber(input).replace(/^00/, "+");
    const bad = (note: string): CheckedNumber => ({ input, status: "bad", digits: "", international: "", country: "", note });
    const number = parsePhoneNumberFromString(text, country as CountryCode);
    const length = validatePhoneNumberLength(text, country as CountryCode);
    if (!/\d/.test(text)) return bad("Not a number");
    if (length === "INVALID_COUNTRY") return bad("Unknown country code");
    if (!number || length === "TOO_SHORT" || length === "NOT_A_NUMBER") return bad("Too short");
    if (length === "TOO_LONG") return bad("Too many digits");
    const base = { input, ...forWhatsApp(number), country: number.country ? names.of(number.country) ?? "" : "" };
    if (seen.has(base.digits)) return { ...base, status: "repeat", note: "Already in the list" };
    seen.add(base.digits);
    if (!number.isValid()) return { ...base, status: "check", note: "Right length, but this range isn’t in use" };
    const type = number.getType();
    return { ...base, status: type && UNLIKELY.has(type) ? "check" : "good", note: type ? TYPES[type] ?? "In use" : "In use" };
  });
}
