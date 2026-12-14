/** Grey one-line note inside a panel: loading, failed or nothing to show. */
export function PanelMessage({ children }: { children: string }) {
  return <p className="px-3 py-4 text-center text-xs leading-4 text-muted-foreground">{children}</p>;
}
