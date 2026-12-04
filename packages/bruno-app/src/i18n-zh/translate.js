import dictMain from './dict';
import dictAll from './dict-all';
import { translatePattern } from './patterns';

export const dictionary = Object.freeze({ ...dictAll, ...dictMain });

/**
 * Translate a complete UI string while preserving its surrounding whitespace.
 * Returns null when there is no exact or pattern-based translation.
 */
export const translateString = (raw) => {
  if (typeof raw !== 'string' || raw.length === 0) return null;

  const key = raw.trim();
  if (!key) return null;

  if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
    const translated = dictionary[key];
    if (translated === key) return null;
    return raw.replace(key, () => translated);
  }

  const translated = translatePattern(key);
  return translated === null ? null : raw.replace(key, () => translated);
};
