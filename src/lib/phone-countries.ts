import { getCountries, getCountryCallingCode, getExampleNumber, Metadata, type CountryCode } from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";
import metadata from "libphonenumber-js/metadata.min.json";
import { forWhatsApp, type PhoneCountry } from "./phone";

/**
 * Every country with a phone code, by name. Only pages rendered on the server
 * import this, and they pass the list on: a browser may spell a country another way.
 */
export const phoneCountries: PhoneCountry[] = (() => {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const plans = new Metadata();
  // The library has this method but leaves it out of its types.
  const trunk = (code: CountryCode) => {
    plans.selectNumberingPlan(code);
    return (plans.numberingPlan as unknown as { nationalPrefix: () => string | undefined }).nationalPrefix() ?? "";
  };
  const sharedBy = metadata.country_calling_codes as Record<string, string[]>;
  return getCountries()
    .flatMap((code) => {
      const example = getExampleNumber(code, examples);
      if (!example) return [];
      const dial = getCountryCallingCode(code);
      return [{
        code,
        name: names.of(code) ?? code,
        dial,
        main: sharedBy[dial][0] === code,
        trunk: trunk(code),
        local: example.formatNational(),
        international: forWhatsApp(example).international,
      }];
    })
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
})();
