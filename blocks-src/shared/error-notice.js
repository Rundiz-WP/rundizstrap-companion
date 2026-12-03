/**
 * Non-dismissible WordPress error notice component for common use in blocks.
 *
 * @package rundizstrap-companion
 * @since 1.0.5
 */


import { Notice } from '@wordpress/components';


/**
 * Display a non-dismissible error notice using WordPress components styling.
 *
 * @since 1.0.5
 * @param {Object} props Component props.
 * @param {*} props.children Notice message content.
 * @returns {JSX.Element|null}
 */
export default function ErrorNotice({ children, ...props }) {
    if (!children) {
        return null;
    }

    return (
        <Notice
            politeness="assertive"
            {...props}
            status="error"
            isDismissible={false}
        >
            {children}
        </Notice>
    );
}// ErrorNotice
