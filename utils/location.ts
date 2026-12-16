import { reverseGeocode, type Place } from './api';

const MESSAGES: Record<number, string> = {
  1: 'Location access is off. Allow Chrome to use your location in your system settings, then try again.',
  2: 'Couldn’t find your location. Try again, or search for your city.',
  3: 'Finding your location took too long. Try again, or search for your city.',
};

/**
 * The user's current place. The extension's `geolocation` permission is granted at
 * install, so this doesn't prompt. Throws an Error with a message fit to show the user.
 */
export async function getCurrentPlace(signal?: AbortSignal): Promise<Place> {
  const position = await new Promise<GeolocationPosition>((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10_000,
      maximumAge: 10 * 60_000,
    }),
  ).catch((error: GeolocationPositionError) => {
    throw new Error(MESSAGES[error.code] ?? MESSAGES[2]);
  });

  const { latitude, longitude } = position.coords;
  try {
    return await reverseGeocode(latitude, longitude, signal);
  } catch {
    // The weather only needs coordinates; a missing name shouldn't block it.
    return { name: 'Current location', country: '', latitude, longitude };
  }
}
