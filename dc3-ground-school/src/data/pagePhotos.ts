/**
 * Real GTM photos and diagrams shown on each teaching page (ids from figures.json).
 * The first id is shown large; the rest are thumbnails. Pages whose `figure` is a
 * manual-figure placeholder show these pictures in its place.
 */
export const PAGE_PHOTOS: Record<string, string[]> = {
  // Aircraft general (GTM-01)
  'gen-1': ['gtm01-side', 'gtm01-front'],
  'gen-2': ['gtm01-cargo'],
  'gen-7': ['gtm01-side', 'gtm01-front'],
  'gen-8': ['gtm01-strut', 'gtm01-tailwheel'],
  'gen-8b': ['gtm01-turn'],
  // Engines and oil (GTM-06)
  'eng-1': ['gtm06-engine'],
  'eng-4': ['gtm06-carb'],
  'eng-4b': ['gtm06-rhd'],
  'eng-5': ['gtm06-pedestal'],
  'eng-8': ['gtm06-exhman', 'gtm06-exhstack'],
  'eng-9': ['gtm06-cowl', 'gtm06-cowlact'],
  'eng-10': ['gtm06-cowlctl'],
  'eng-11': ['gtm06-cht'],
  'eng-12': ['gtm06-pedestal'],
  'oil-1': ['gtm06-oilsys', 'gtm06-oildiag'],
  'oil-2': ['gtm06-oiltank', 'gtm06-filler', 'gtm06-oilcheck'],
  'oil-4': ['gtm06-oilcooler'],
  'oil-5': ['gtm06-oilsov', 'gtm06-shutoffs'],
  'oil-6': ['gtm06-oilpress', 'gtm06-oiltemp'],
  'oil-7': ['gtm06-lowoil', 'gtm04-lowoil'],
  // Propeller (GTM-07)
  'prop-4': ['gtm06-lowoil'],
  'prop-6': ['gtm07-feather', 'gtm07-feathelec'],
  'prop-7': ['gtm07-unfeather'],
  // Fuel (GTM-05)
  'fuel-tanks-2': ['gtm05-system'],
  'fuel-tanks-3': ['gtm05-maindrain', 'gtm05-auxdrain'],
  'fuel-tanks-4': ['gtm05-qty'],
  'fuel-feed-1': ['gtm05-placard', 'gtm05-selector'],
  'fuel-feed-2': ['gtm05-strainer'],
  'fuel-feed-3': ['gtm05-system'],
  'fuel-ind-1': ['gtm05-qty', 'gtm05-press', 'gtm05-placard'],
  'fuel-ind-2': ['gtm05-qty'],
  'fuel-ind-3': ['gtm05-press', 'gtm04-englights'],
  // Electrical (GTM-02)
  'elec-1': ['gtm02-elec'],
  'elec-4': ['gtm02-batsw'],
  'elec-6': ['gtm02-elec'],
  'elec-10': ['gtm02-volt', 'gtm02-amps'],
  // Hydraulics, gear, controls (GTM-13/14/06)
  'hyd-3': ['gtm13-schem', 'gtm13-diag'],
  'hyd-11': ['gtm06-shutoffs'],
  'gear-2': ['gtm14-latch'],
  'gear-5': ['gtm14-safety', 'gtm14-latch'],
  'gear-8': ['gtm14-pin'],
  'gear-9': ['gtm01-tailwheel', 'gtm06-pedestal'],
  'gear-13': ['gtm06-pedestal'],
  'fc-3': ['gtm06-pedestal'],
  // Instruments and avionics (GTM-16)
  'ins-7': ['gtm16-vacuum'],
  'ins-9': ['gtm16-radiopwr'],
  // Warning and fire (GTM-04/08)
  'warn-1': ['gtm04-englights', 'gtm04-lowoil'],
  'warn-3': ['gtm04-englights', 'gtm04-lowoil'],
  'fire-3': ['gtm08-firedet'],
  // Ice, heater (GTM-10/11)
  'ice-2': ['gtm10-deice'],
  'ice-4': ['gtm10-deice'],
  'env-1': ['gtm11-heatcool'],
  'env-6': ['gtm11-heaterelec'],
  'env-8': ['gtm11-heatcool'],
  'env-11': ['gtm11-heatcool'],
};
