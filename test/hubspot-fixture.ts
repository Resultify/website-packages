/* The HubSpot app's tests price with the frozen files in test/fixtures, and with AI design's
   discount bands of src/config.ts (20% to 50h, 25% to 100h, 30% after), which the frozen files
   leave at 0: the quote's lines carry that discount, so the tests need one. */
import { buildCatalogFrom, useCatalog } from "../src/catalog.ts";
import { fixtureConfig, fixtureHoursText } from "./fixture.ts";

export { fixtureConfig };

const withBands = buildCatalogFrom(fixtureHoursText, {
  ...fixtureConfig,
  rules: {
    ...fixtureConfig.rules,
    "ai-discount-percent": 20,
    "ai-discount-band-2-from": 50,
    "ai-discount-band-2-percent": 25,
    "ai-discount-band-3-from": 100,
    "ai-discount-band-3-percent": 30,
  },
});

/** Prices with the frozen files and the discount bands from here on. */
export function useAiBands(): void {
  useCatalog(withBands);
}
