"use client";

import { useState } from "react";
import { CUSTOMER_TEXT, type CustomerShortcutAction } from "@zimple/shared";
import { Skeleton } from "@/components/layout/skeleton";
import { usePosLocations } from "@/features/pos/hooks/usePosLocations";
import { focusById } from "@/lib/utils/focusById";
import { toApiError } from "@/services/toApiError";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useCustomerShortcuts } from "../hooks/useCustomerShortcuts";
import { useSaveCustomer } from "../hooks/useSaveCustomer";
import { useSaveCustomerDraft } from "../hooks/useSaveCustomerDraft";
import { useVerifyGstin } from "../hooks/useVerifyGstin";
import { useWhatsappStatement } from "../hooks/useWhatsappStatement";
import { CUSTOMER_ELEMENT_IDS } from "../lib/customerElementIds";
import { getCustomerFormProblem } from "../lib/getCustomerFormProblem";
import { AddressSection } from "./addressSection";
import { ContactSection } from "./contactSection";
import { CreditSection } from "./creditSection";
import { CustomerAuditPanel } from "./customerAuditPanel";
import { CustomerDirectoryPanel } from "./customerDirectoryPanel";
import { CustomerEditorHeader, type CustomerEditorView } from "./customerEditorHeader";
import { CustomerFooterBar } from "./customerFooterBar";
import { CustomerHotkeys } from "./customerHotkeys";
import { CustomerSessionBar } from "./customerSessionBar";
import { LedgerStatementDialog } from "./ledgerStatementDialog";
import { LoyaltySection } from "./loyaltySection";
import { ProfileSection } from "./profileSection";

type Message = { tone: "error" | "ok"; text: string } | null;

/**
 * Customer Master Creation & Edit: the directory on the left, the five-section customer form on the right.
 * F10 saves (POST new / PATCH edit), Ctrl+S keeps a draft, Esc resets, Ins starts a New Customer, F2 searches.
 */
export function CustomerMasterScreen() {
  const { state, dispatch, customer, loading, dirty } = useCustomerEditor();
  const firstLocationId = usePosLocations().data?.[0]?.id ?? "";
  const save = useSaveCustomer();
  const draft = useSaveCustomerDraft();
  const verify = useVerifyGstin();
  const whatsapp = useWhatsappStatement();
  const [view, setView] = useState<CustomerEditorView>("edit");
  const [statementOpen, setStatementOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const fail = (error: unknown) => setMessage({ tone: "error", text: toApiError(error).message });
  const leave = () => !dirty || window.confirm(CUSTOMER_TEXT.confirmDiscard);

  const onSelect = (id: string) => {
    if (id === state.selectedId || !leave()) return;
    setMessage(null);
    setView("edit");
    dispatch({ type: "select", id });
  };
  const onNew = () => {
    if (!leave()) return;
    setMessage(null);
    setView("edit");
    dispatch({ type: "newCustomer", locationId: firstLocationId });
    focusById(CUSTOMER_ELEMENT_IDS.customerName);
  };
  const onSave = () => {
    if (save.isPending) return;
    const problem = getCustomerFormProblem(state.form);
    if (problem) return setMessage({ tone: "error", text: problem });
    save.mutate(
      { form: state.form, customerId: customer?.id ?? null },
      {
        onSuccess: (saved) => {
          if (!customer) dispatch({ type: "select", id: saved.id });
          setMessage({ tone: "ok", text: CUSTOMER_TEXT.saved });
        },
        onError: fail,
      },
    );
  };
  const onDraft = () =>
    !draft.isPending &&
    draft.mutate({ form: state.form, customerId: customer?.id ?? null }, { onSuccess: () => setMessage({ tone: "ok", text: CUSTOMER_TEXT.draftSaved }), onError: fail });
  const onCancel = () => {
    if (dirty && !window.confirm(CUSTOMER_TEXT.confirmDiscard)) return;
    setMessage(null);
    dispatch({ type: "reset" });
  };
  const onVerifyGstin = () =>
    customer &&
    verify.mutate(customer.id, {
      onSuccess: (result) => setMessage({ tone: "ok", text: result.checked ? CUSTOMER_TEXT.gstinVerified(result.customer_gstin_status) : CUSTOMER_TEXT.gstinPortalUnavailable }),
      onError: fail,
    });
  const onWhatsapp = () =>
    customer &&
    whatsapp.mutate(customer.id, { onSuccess: (result) => setMessage({ tone: "ok", text: CUSTOMER_TEXT.statementSent(result.sent_to, result.status) }), onError: fail });

  const handlers: Record<CustomerShortcutAction, () => void> = {
    help: () => setHelpOpen((open) => !open),
    search: () => focusById(CUSTOMER_ELEMENT_IDS.directorySearch),
    draft: onDraft,
    save: onSave,
    cancel: () => (helpOpen ? setHelpOpen(false) : onCancel()),
    new: onNew,
  };
  useCustomerShortcuts(handlers);

  return (
    <>
      <CustomerSessionBar hotkeys={<CustomerHotkeys onAction={(action) => handlers[action]()} helpOpen={helpOpen} />} />
      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <CustomerDirectoryPanel selectedId={state.selectedId} onSelect={onSelect} onNew={onNew} />
        {loading ? (
          <Skeleton className="h-96 rounded-xl" />
        ) : (
          <div className="flex min-w-0 flex-col gap-4">
            <CustomerEditorHeader
              view={view}
              onView={setView}
              saving={save.isPending}
              verifying={verify.isPending}
              sending={whatsapp.isPending}
              onSave={onSave}
              onStatement={() => setStatementOpen(true)}
              onWhatsapp={onWhatsapp}
              onVerifyGstin={onVerifyGstin}
            />
            {view === "audit" && customer ? (
              <CustomerAuditPanel customerId={customer.id} />
            ) : (
              <>
                <ProfileSection />
                <ContactSection />
                <AddressSection />
                <CreditSection />
                <LoyaltySection />
              </>
            )}
            <CustomerFooterBar message={message} saving={save.isPending} drafting={draft.isPending} onCancel={onCancel} onDraft={onDraft} onSave={onSave} />
          </div>
        )}
      </div>
      {statementOpen && customer && <LedgerStatementDialog customerId={customer.id} customerName={customer.customer_name} onClose={() => setStatementOpen(false)} />}
    </>
  );
}
