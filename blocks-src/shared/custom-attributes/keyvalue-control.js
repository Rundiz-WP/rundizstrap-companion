/**
 * Key value controls for common use in blocks.
 * 
 * @package rundizstrap-companion
 * @since 0.0.1
 */


import { __, _n, sprintf } from '@wordpress/i18n';

import {
    TextControl,
    Button,
} from '@wordpress/components';

import { useEffect, useState } from '@wordpress/element';

import ErrorNotice from '../error-notice.js';

import {
    sanitizeAttributeKey,
    sanitizeAttributeValue,
} from './attributes.js';


/**
 * Key-Value input control.
 * 
 * @since 0.0.1
 * @param {Object} props Component props.
 * @param {string} props.label The label text.
 * @param {object} props.value Key-value object.
 * @param {object} props.onChange The onchange callback.
 * @param {string} props.prefix attribute prefix. For example: `aria-`, `data-`.
 */
export default function KeyValueCtrl ({ label, value, onChange, prefix = '' }) {
    // Ensure value is an object
    const attributes = value || {};
    const [localAttributes, setLocalAttributes] = useState([]);

    useEffect(() => {
        // Convert object to array for editing
        const attrsArray = Object.entries(attributes).map(([key, val]) => ({ key, val }));
        setLocalAttributes(attrsArray);
    }, [value]);

    const toSanitizedAttributesObject = (items) => items.reduce((obj, item) => {
        const sanitizedKey = sanitizeAttributeKey(item.key, prefix);

        if (!sanitizedKey) {
            return obj;
        }

        obj[sanitizedKey] = sanitizeAttributeValue(item.val);

        return obj;
    }, {});

    const areObjectsEqual = (objA, objB) => {
        const keysA = Object.keys(objA);
        const keysB = Object.keys(objB);

        if (keysA.length !== keysB.length) {
            return false;
        }

        return keysA.every((key) => objA[key] === objB[key]);
    };

    const getDuplicateKeys = (items) => {
        // Check duplicate keys using sanitized format to prevent collisions.
        const seen = new Set();
        const duplicates = new Set();

        items.forEach((attr) => {
            const sanitizedKey = sanitizeAttributeKey(attr.key, prefix);

            if (!sanitizedKey) {
                return;
            }

            if (seen.has(sanitizedKey)) {
                duplicates.add(sanitizedKey);
            } else {
                seen.add(sanitizedKey);
            }
        });

        return Array.from(duplicates);
    };

    const commitAttributes = (items) => {
        if (getDuplicateKeys(items).length > 0) {
            return;
        }

        const nextAttributes = toSanitizedAttributesObject(items);

        if (!areObjectsEqual(nextAttributes, attributes)) {
            onChange(nextAttributes);
        }
    };

    const updateAttribute = (index, field, newValue) => {
        const newAttributes = localAttributes.map((item, i) => (
            i === index ? { ...item, [field]: newValue } : item
        ));
        setLocalAttributes(newAttributes);
    };

    const addAttribute = () => {
        const newAttributes = [...localAttributes, { key: '', val: '' }];
        setLocalAttributes(newAttributes);
    };

    const removeAttribute = (index) => {
        const newAttributes = localAttributes.filter((_, i) => i !== index);
        setLocalAttributes(newAttributes);
        commitAttributes(newAttributes);
    };

    const duplicateKeys = getDuplicateKeys(localAttributes);
    const duplicateKeySet = new Set(duplicateKeys);
    const hasDuplicates = duplicateKeys.length > 0;
    const duplicateAttributeNames = duplicateKeys
        .map((key) => (prefix ? `${prefix}${key}` : key))
        .join(', ');

    return (
        <div className="components-base-control">
            <label className="components-base-control__label">{label}</label>
            {localAttributes.map((attr, index) => {
                const sanitizedKey = sanitizeAttributeKey(attr.key, prefix);
                const isDuplicate = sanitizedKey !== '' && duplicateKeySet.has(sanitizedKey);

                return (
                    <div key={index} style={{ display: 'flex', marginBottom: '5px', gap: '5px' }}>
                        <TextControl
                            placeholder={__('Key', 'rundizstrap-companion')}
                            value={attr.key}
                            aria-invalid={isDuplicate || undefined}
                            onChange={(val) => updateAttribute(index, 'key', val)}
                            onBlur={() => commitAttributes(localAttributes)}
                        />
                        <TextControl
                            placeholder={__('Value', 'rundizstrap-companion')}
                            value={attr.val}
                            onChange={(val) => updateAttribute(index, 'val', val)}
                            onBlur={() => commitAttributes(localAttributes)}
                        />
                        <Button
                            size="small"
                            isDestructive
                            variant="secondary"
                            icon="trash"
                            onClick={() => removeAttribute(index)}
                            label={__('Remove', 'rundizstrap-companion')}
                        />
                    </div>
                );
            })}
            {hasDuplicates && (
                <div style={{ margin: '8px 0' }}>
                    <ErrorNotice>
                        {sprintf(
                            /* translators: %s: Comma-separated list of duplicate attribute names. */
                            _n(
                                'Duplicate attribute name: %s. Please use a unique attribute name.',
                                'Duplicate attribute names: %s. Please use unique attribute names.',
                                duplicateKeys.length,
                                'rundizstrap-companion'
                            ),
                            duplicateAttributeNames
                        )}
                    </ErrorNotice>
                </div>
            )}
            <Button variant="secondary" onClick={addAttribute} size="small">
                {__('Add attribute', 'rundizstrap-companion')}
            </Button>
        </div>
    );
};// KeyValueCtrl
