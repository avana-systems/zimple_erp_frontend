/** A single app-wide callback the API layer can fire and a React component can listen to. */
export function createSignal() {
  let handler: (() => void) | null = null;
  return {
    setHandler(next: (() => void) | null) {
      handler = next;
    },
    notify() {
      handler?.();
    },
  };
}
