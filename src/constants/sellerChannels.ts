export const sellerChannels = [
  {
    id: 'website',
    label: 'Website',
    selected: true,
    hasInput: true,
    placeholder: 'Enter website URL',
  },
  {
    id: 'social-media',
    label: 'Social Media',
    selected: false,
    hasInput: false,
  },
  {
    id: 'retail-store',
    label: 'Retail Store',
    selected: false,
    hasInput: false,
  },
  {
    id: 'getting-started',
    label: 'Getting Started',
    selected: false,
    hasInput: false,
  },
  {
    id: 'other-platforms',
    label: 'Other Platforms',
    selected: true,
    hasInput: false,
  },
] as const;
