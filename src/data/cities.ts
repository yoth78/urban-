// Single source of truth for every city Urban Finds operates in or is launching in.

export const ACTIVE_CITIES = ['Addis Ababa', 'Hawassa', 'Adama'] as const;

export const UPCOMING_CITIES = [
  'Bishoftu',
  'Arbaminch',
  'Dire Dawa',
  'Jijiga',
  'Harar',
  'Mekele',
  'Bahir Dar',
] as const;

export const ALL_CITIES: string[] = [...ACTIVE_CITIES, ...UPCOMING_CITIES];

export const isUpcomingCity = (city: string) =>
  (UPCOMING_CITIES as readonly string[]).includes(city);
