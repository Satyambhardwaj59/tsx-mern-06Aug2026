export const getColorForSpecies = (species: string): { primary: string; secondary: string } => {
  const colors: Record<string, { primary: string; secondary: string }> = {
    'Human': { primary: '#F30050', secondary: '#ff6b9d' },
    'Droid': { primary: '#00d4ff', secondary: '#66e8ff' },
    'Wookie': { primary: '#8B7355', secondary: '#a68b72' },
    'Unknown': { primary: '#7c3aed', secondary: '#a78bfa' },
    'Gungan': { primary: '#f59e0b', secondary: '#fbbf24' },
    'Twi\'lek': { primary: '#ec4899', secondary: '#f472b6' },
    'Hutt': { primary: '#ef4444', secondary: '#f87171' },
  };
  
  return colors[species] || colors['Unknown'];
};