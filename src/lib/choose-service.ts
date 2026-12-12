/**
 * Lets any "ask about this" link preselect the service in the contact form.
 * A DOM event keeps the sections independent of each other.
 */
const eventName = "site:choose-service";

export const chooseService = (id: string) =>
  window.dispatchEvent(new CustomEvent<string>(eventName, { detail: id }));

export function onServiceChosen(handler: (id: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}
