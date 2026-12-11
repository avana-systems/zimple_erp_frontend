/** A `useSyncExternalStore` subscribe that never fires: for values that only differ between server and client. */
export function noopSubscribe(): () => void {
  return () => {};
}
