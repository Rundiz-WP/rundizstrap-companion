/**
 * Bootstrap navbar container block edit component.
 * 
 * @package rundizstrap-companion
 * @since 0.0.1
 */


import { __ } from '@wordpress/i18n';

import { useBlockProps, InspectorControls, useInnerBlocksProps } from '@wordpress/block-editor';

import {
    SelectControl,
    TextControl,
    __experimentalToolsPanel as ToolsPanel,
    __experimentalToolsPanelItem as ToolsPanelItem
} from '@wordpress/components';

import KeyValueCtrl from '../shared/custom-attributes/keyvalue-control.js';

import attribute_to_props from '../shared/custom-attributes/attributes.js';

import { sanitize_html_class_list } from '../shared/custom-attributes/sanitize.js';

import {
    blockLevelTagNameOptions,
    sanitizeTagName
} from '../shared/custom-attributes/tag-block-level.js';


const DEFAULT_TAG_NAME = 'nav';

const DEFAULT_CONTAINER_TAG_NAME = 'div';

const BLOCK_LEVEL_TAG_NAME_OPTIONS = blockLevelTagNameOptions.map((item) => ({
    label: '<' + item + '>',
    value: item,
}));


export default function Edit({ attributes, setAttributes }) {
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

    const blockProps = useBlockProps({
        className: 'navbar',
        ...attribute_to_props(dataAttributes, 'data-'),
        ...attribute_to_props(ariaAttributes, 'aria-'),
    });

    const innerBlocksProps = useInnerBlocksProps({
        className: sanitizedContainerClassName,
        ...attribute_to_props(containerDataAttributes, 'data-'),
        ...attribute_to_props(containerAriaAttributes, 'aria-'),
    });

    // Helper to check if objects are empty
    const isObjectEmpty = (obj) => Object.keys(obj || {}).length === 0;

    return (
        <>
            <InspectorControls>
                <ToolsPanel
                    label={__('Navbar Settings', 'rundizstrap-companion')}
                    resetAll={() => setAttributes({
                        tagName: DEFAULT_TAG_NAME,
                        dataAttributes: {},
                        ariaAttributes: {}
                    })}
                >
                    <ToolsPanelItem
                        hasValue={() => tagName !== DEFAULT_TAG_NAME}
                        label={__('Tag Name', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ tagName: DEFAULT_TAG_NAME })}
                        isShownByDefault
                    >
                        <SelectControl
                            label={__('Tag Name', 'rundizstrap-companion')}
                            value={SanitizedTagName}
                            options={BLOCK_LEVEL_TAG_NAME_OPTIONS}
                            onChange={(value) => setAttributes({ tagName: sanitizeTagName(value, DEFAULT_TAG_NAME) })}
                        />
                    </ToolsPanelItem>

                    <ToolsPanelItem
                        hasValue={() => !isObjectEmpty(dataAttributes)}
                        label={__('Data attributes', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ dataAttributes: {} })}
                        isShownByDefault
                    >
                        <KeyValueCtrl
                            label={__('Data attributes', 'rundizstrap-companion') + ' '}
                            value={dataAttributes}
                            onChange={(value) => setAttributes({ dataAttributes: value })}
                            prefix="data-"
                        />
                    </ToolsPanelItem>

                    <ToolsPanelItem
                        hasValue={() => !isObjectEmpty(ariaAttributes)}
                        label={__('Aria attributes', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ ariaAttributes: {} })}
                        isShownByDefault
                    >
                        <KeyValueCtrl
                            label={__('Aria attributes', 'rundizstrap-companion') + ' '}
                            value={ariaAttributes}
                            onChange={(value) => setAttributes({ ariaAttributes: value })}
                            prefix="aria-"
                        />
                    </ToolsPanelItem>
                </ToolsPanel>

                <ToolsPanel
                    label={__('Container Settings', 'rundizstrap-companion')}
                    resetAll={() => setAttributes({
                        containerTagName: DEFAULT_CONTAINER_TAG_NAME,
                        containerClassName: 'container-fluid',
                        containerDataAttributes: {},
                        containerAriaAttributes: {}
                    })}
                >
                    <ToolsPanelItem
                        hasValue={() => containerTagName !== DEFAULT_CONTAINER_TAG_NAME}
                        label={__('Container Tag Name', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ containerTagName: DEFAULT_CONTAINER_TAG_NAME })}
                        isShownByDefault
                    >
                        <SelectControl
                            label={__('Container Tag Name', 'rundizstrap-companion')}
                            value={SanitizedContainerTagName}
                            options={BLOCK_LEVEL_TAG_NAME_OPTIONS}
                            onChange={(value) => setAttributes({ containerTagName: sanitizeTagName(value, DEFAULT_CONTAINER_TAG_NAME) })}
                        />
                    </ToolsPanelItem>

                    <ToolsPanelItem
                        hasValue={() => containerClassName !== 'container-fluid'}
                        label={__('Container Class', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ containerClassName: 'container-fluid' })}
                        isShownByDefault
                    >
                        <TextControl
                            label={__('Container Class', 'rundizstrap-companion')}
                            value={containerClassName}
                            onChange={(value) => setAttributes({ containerClassName: sanitize_html_class_list(value, true) })}
                            onBlur={() => setAttributes({ containerClassName: sanitize_html_class_list(containerClassName || '') })}
                            help={__('Default is container-fluid. You can change to container, container-lg, etc.', 'rundizstrap-companion')}
                        />
                    </ToolsPanelItem>

                    <ToolsPanelItem
                        hasValue={() => !isObjectEmpty(containerDataAttributes)}
                        label={__('Container data attributes', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ containerDataAttributes: {} })}
                        isShownByDefault
                    >
                        <KeyValueCtrl
                            label={__('Container data attributes', 'rundizstrap-companion') + ' '}
                            value={containerDataAttributes}
                            onChange={(value) => setAttributes({ containerDataAttributes: value })}
                            prefix="data-"
                        />
                    </ToolsPanelItem>

                    <ToolsPanelItem
                        hasValue={() => !isObjectEmpty(containerAriaAttributes)}
                        label={__('Container aria attributes', 'rundizstrap-companion')}
                        onDeselect={() => setAttributes({ containerAriaAttributes: {} })}
                        isShownByDefault
                    >
                        <KeyValueCtrl
                            label={__('Container aria attributes', 'rundizstrap-companion') + ' '}
                            value={containerAriaAttributes}
                            onChange={(value) => setAttributes({ containerAriaAttributes: value })}
                            prefix="aria-"
                        />
                    </ToolsPanelItem>
                </ToolsPanel>
            </InspectorControls>

            <SanitizedTagName {...blockProps}>
                <SanitizedContainerTagName {...innerBlocksProps} />
            </SanitizedTagName>
        </>
    );
}// Edit
