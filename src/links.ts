/**
 * Outbound destinations. One place, so none of them is a string literal buried
 * in a component.
 */

/**
 * The app. Where an owner signs up and creates their restaurant, which is why
 * it — and not the mailto — is the primary action on every surface of the page.
 *
 * It is a different origin, so every link to it is a real anchor with
 * `target="_blank"` and `rel="noopener noreferrer"`; see `StartButton`.
 */
export const APP_URL = 'https://admin.easymaz.app';
