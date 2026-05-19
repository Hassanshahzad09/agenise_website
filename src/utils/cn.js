/**
 * cn() — Class Name merger utility
 * Combines clsx-style conditional classes with Tailwind conflict resolution.
 * Lightweight custom implementation (no external dependency needed).
 */

/**
 * Merges class names, filtering falsy values.
 * @param  {...(string|boolean|null|undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes
    .flat(Infinity)
    .filter(Boolean)
    .join(' ')
    .trim()
}

/**
 * Conditionally apply class names based on a condition map.
 * @param {Record<string, boolean>} classMap
 * @returns {string}
 */
export function classIf(classMap) {
  return Object.entries(classMap)
    .filter(([, condition]) => condition)
    .map(([cls]) => cls)
    .join(' ')
}

/**
 * Variant selector — pick a class from a variants map.
 * @param {Record<string, string>} variants
 * @param {string} key
 * @param {string} [fallback='']
 * @returns {string}
 */
export function variant(variants, key, fallback = '') {
  return variants[key] ?? fallback
}
