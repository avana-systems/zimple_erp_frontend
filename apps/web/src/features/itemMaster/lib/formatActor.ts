import type { Actor } from "@/services/itemMasterService";

/** "Rajesh Sharma (Store Manager)" for an employee, just the name for the business account itself, or null. */
export function formatActor(actor: Actor): string | null {
  if (!actor) return null;
  return actor.kind === "employee" && actor.designation ? `${actor.name} (${actor.designation})` : actor.name;
}
