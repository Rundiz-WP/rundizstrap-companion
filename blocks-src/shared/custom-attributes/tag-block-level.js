/**
 * Shared tag name configuration and sanitize utilities for blocks.
 *
 * @package rundizstrap-companion
 * @since 0.0.4
 * @link https://www.geeksforgeeks.org/html/html-block-and-inline-elements/ Example list of HTML block level.
 */

export const blockLevelTagNameOptions = [
    'div',
    'header',
    'main',
    'nav',
    'section',
    'article',
    'aside',
    'footer',
];


export const allowedBlockLevelTagNames = new Set(blockLevelTagNameOptions);


/**
 * Sanitize tag name and fallback to provided default tag.
 *
 * @since 0.0.4
 * @param {string} tagName
 * @param {string} defaultTagName Manually-defined default tag for each block.
 * @returns {string}
 */
export function sanitizeTagName(tagName, defaultTagName) {
    const normalizedTagName = String(tagName || '').trim().toLowerCase();
    const normalizedDefaultTagName = String(defaultTagName || '').trim().toLowerCase();

    if (allowedBlockLevelTagNames.has(normalizedTagName)) {
        return normalizedTagName;
    }

    if (allowedBlockLevelTagNames.has(normalizedDefaultTagName)) {
        return normalizedDefaultTagName;
    }

    return 'div';
}// sanitizeTagName
