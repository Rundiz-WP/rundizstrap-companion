/**
 * Bootstrap navbar container block save component.
 * 
 * @package rundizstrap-companion
 * @since 0.0.1
 */


import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

import attribute_to_props from '../shared/custom-attributes/attributes.js';

import { sanitize_html_class_list } from '../shared/custom-attributes/sanitize.js';

import { sanitizeTagName } from '../shared/custom-attributes/tag-block-level.js';


const DEFAULT_TAG_NAME = 'nav';

const DEFAULT_CONTAINER_TAG_NAME = 'div';


export default function Save({ attributes }) {
    const {
        tagName,
        dataAttributes,
        ariaAttributes,
        containerTagName,
        containerClassName,
        containerDataAttributes,
        containerAriaAttributes
    } = attributes;

    const SanitizedTagName = sanitizeTagName(tagName, DEFAULT_TAG_NAME);
    const SanitizedContainerTagName = sanitizeTagName(containerTagName, DEFAULT_CONTAINER_TAG_NAME);
    const sanitizedContainerClassName = sanitize_html_class_list(containerClassName || '');

    const blockProps = useBlockProps.save({
        className: 'navbar'
    });

    const outerDataProps = attribute_to_props(dataAttributes, 'data-');
    const outerAriaProps = attribute_to_props(ariaAttributes, 'aria-');

    // Merge outer attributes into blockProps
    Object.assign(blockProps, outerDataProps, outerAriaProps);

    const innerDataProps = attribute_to_props(containerDataAttributes, 'data-');
    const innerAriaProps = attribute_to_props(containerAriaAttributes, 'aria-');

    // Construct inner props
    const innerProps = {
        className: sanitizedContainerClassName,
        ...innerDataProps,
        ...innerAriaProps
    };

    return (
        <SanitizedTagName {...blockProps}>
            <SanitizedContainerTagName {...innerProps}>
                <InnerBlocks.Content />
            </SanitizedContainerTagName>
        </SanitizedTagName>
    );
}// Save
