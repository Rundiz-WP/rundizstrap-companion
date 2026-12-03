/**
 * Customizable div block save component.
 *
 * @package rundizstrap-companion
 * @since 0.0.1
 */

import { useInnerBlocksProps, useBlockProps } from '@wordpress/block-editor';

import attribute_to_props from '../shared/custom-attributes/attributes.js';

import sanitize_text_field from '../shared/custom-attributes/sanitize.js';

import { sanitizeTagName } from '../shared/custom-attributes/tag-block-level.js';


const DEFAULT_TAG_NAME = 'div';


/**
 * Save component for customizable div block.
 *
 * @param {Object} props Block props.
 * @param {Object} props.attributes Block attributes.
 * @return {JSX.Element} The saved element.
 */
export default function Save({ attributes }) {
    const {
        tagName,
        accesskey,
        lang,
        role,
        tabindex,
        title,
        dataAttributes,
        ariaAttributes,
    } = attributes;
    const SanitizedTagName = sanitizeTagName(tagName, DEFAULT_TAG_NAME);
    const sanitizedAccesskey = sanitize_text_field(accesskey);
    const sanitizedLang = sanitize_text_field(lang);
    const sanitizedRole = sanitize_text_field(role);
    const sanitizedTitle = sanitize_text_field(title);

    const blockProps = useBlockProps.save({
        ...(sanitizedAccesskey ? { accessKey: sanitizedAccesskey } : {}),
        ...(sanitizedLang ? { lang: sanitizedLang } : {}),
        ...(sanitizedRole ? { role: sanitizedRole } : {}),
        ...(Number.isInteger(tabindex) ? { tabIndex: tabindex } : {}),
        ...(sanitizedTitle ? { title: sanitizedTitle } : {}),
        ...attribute_to_props(dataAttributes, 'data-'),
        ...attribute_to_props(ariaAttributes, 'aria-'),
    });

    const innerBlocksProps = useInnerBlocksProps.save(blockProps);

    return <SanitizedTagName {...innerBlocksProps} />;
}// Save
