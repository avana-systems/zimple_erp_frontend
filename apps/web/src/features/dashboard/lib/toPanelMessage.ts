import { DASHBOARD_TEXT } from "@zimple/shared";

/** Text for a panel with no rows: loading, failed, or the panel's own empty message. */
export function toPanelMessage(query: { isPending: boolean; isError: boolean }, empty: string): string {
  if (query.isPending) return DASHBOARD_TEXT.loading;
  if (query.isError) return DASHBOARD_TEXT.loadFailed;
  return empty;
}
