/**
 * @file useDialogFocus.js
 * @description Keyboard focus helper for pop-up dialogs: moves focus into the
 * dialog when it opens, keeps Tab inside it, closes it on Escape and gives
 * focus back to the control that opened it.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-67 | SRS: WCAG 2.1.1, 2.4.3, 4.1.2
 *
 * Usage:
 *   const dialogRef = useDialogFocus(isOpen, onClose);
 *   <div role="dialog" aria-modal="true" tabIndex={-1} ref={dialogRef}>...</div>
 */

import { useLayoutEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Purpose: Manage focus for one dialog.
 *
 * Parameters:
 * - isOpen: true while the dialog is showing
 * - onClose: function that closes the dialog
 * - options: native modal mode, opener override and optional initial focus ref
 *
 * Returns: a ref to put on the dialog container (give it tabIndex={-1})
 */
export default function useDialogFocus(isOpen, onClose, { modal, opener, initialFocusRef } = {}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useLayoutEffect(() => {
    if (!isOpen) return undefined;
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const owner = dialog.ownerDocument;
    const previousFocus = opener || owner.activeElement;
    if (modal) dialog.showModal();
    (initialFocusRef?.current || dialog).focus({ preventScroll: true });

    // Escape closes; Tab and Shift+Tab wrap around inside the dialog.
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(dialog.querySelectorAll(FOCUSABLE));
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = owner.activeElement;
      if (event.shiftKey && (active === first || !items.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };
    owner.addEventListener("keydown", onKeyDown);

    return () => {
      owner.removeEventListener("keydown", onKeyDown);
      if (modal) dialog.close();
      if (previousFocus?.isConnected && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };
  }, [isOpen, modal, opener, initialFocusRef]);

  return dialogRef;
}
