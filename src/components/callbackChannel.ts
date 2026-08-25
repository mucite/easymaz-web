/**
 * The channel a plan card uses to ask the callback form to open with that plan
 * attached.
 *
 * <p>A custom event rather than lifted state or a context, because the two components are far apart
 * in the tree — a plan card is inside a Section inside a grid — and the only thing that needs to
 * travel is one string, once, in response to a click. Threading a setter through three components
 * that have no other reason to know about it would be the larger change.
 *
 * <p>It lives in its own module rather than beside the form because a file that exports both a
 * component and a plain function opts out of React Fast Refresh: editing the form would reload the
 * whole page instead of swapping the component.
 */
export const ASK_FOR_CALLBACK = 'easymaz:callback';

export function askForCallback(plan?: string) {
  window.dispatchEvent(new CustomEvent(ASK_FOR_CALLBACK, { detail: { plan } }));
}
