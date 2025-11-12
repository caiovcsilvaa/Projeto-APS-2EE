export const clubsOptions = [
  { label: 'Sport Club do Recife', value: 'sport' },
  { label: 'Clube Náutico Capibaribe', value: 'nautico' },
  { label: 'Santa Cruz Futebol Clube', value: 'santa-cruz' },
  { label: 'América Futebol Clube', value: 'america' },
  { label: 'Central Sport Club', value: 'central' },
  { label: 'Retrô Futebol Clube', value: 'retro' },
];

export const organizedFansOptions: Record<string, { label: string; value: string }[]> = {
  sport: [
    { label: 'Inferno Coral', value: 'inferno-coral' },
    { label: 'Torcida Jovem do Sport', value: 'tjs' },
    { label: 'Leões da TUF', value: 'leoes-tuf' },
  ],
  nautico: [
    { label: 'Torcida Jovem do Náutico', value: 'tjn' },
    { label: 'Torpedo Alvirrubro', value: 'torpedo' },
    { label: 'Timbú do Povo', value: 'timbu-povo' },
  ],
  'santa-cruz': [
    { label: 'Fanáticos pela Cobra Coral', value: 'fanaticos' },
    { label: 'Torcida Jovem Coralina', value: 'tjc' },
    { label: 'Inferno Coral SC', value: 'inferno-sc' },
  ],
  america: [
    { label: 'Torcida Organizada do América', value: 'toa' },
    { label: 'Vermelhão Organizado', value: 'vermelhao' },
  ],
  central: [
    { label: 'Torcida Organizada do Central', value: 'toc' },
    { label: 'Patusco Organizado', value: 'patusco' },
  ],
  retro: [
    { label: 'Torcida Organizada do Retrô', value: 'tor' },
    { label: 'Fênix Organizada', value: 'fenix' },
  ],
};