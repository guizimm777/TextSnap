// Aircraft configurations the source documents describe. Every lesson page and
// question names the configuration it applies to.
export const VARIANTS: Record<string, { name: string; description: string }> = {
  'gtm-r1830': {
    name: 'DC-3 · P&W R-1830-92 (GTM configuration)',
    description:
      'The DC-3 described by the Aviator Network Ground Training Manual (GTM, 2005): two Pratt & Whitney R-1830-92 engines, ' +
      'four-tank fuel system (2 × 210 gal main, 2 × 201 gal auxiliary). Values are those of the manual’s own training aircraft ' +
      '(GTM 0.3: “data and techniques unique to our operation only”). Check every value against the AFM and equipment of the airplane you fly.',
  },
  'gtm-icing': {
    name: 'DC-3 certified for known icing (some aircraft)',
    description: 'GTM 1.2: “Some DC-3 aircraft are also certified for flight in known icing conditions.” Applies only to those aircraft.',
  },
  'refs-other': {
    name: 'Other references (not the GTM configuration)',
    description: 'A USAF/Navy C-47 flight manual and a 1952 airline instructor’s guide. Equipment, limits and speeds can differ from the GTM airplane; the GTM governs this course.',
  },
};
