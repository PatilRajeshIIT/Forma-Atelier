import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

interface UseAccessibleDialogOptions {
  isOpen: boolean;
  onClose: () => void;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Reusable WCAG 2.2 AA modal dialog hook:
 * - Captures and restores triggering focus on close/unmount
 * - Sets initial focus inside the dialog
 * - Traps Tab and Shift+Tab keyboard focus within the dialog
 * - Handles Escape-to-close
 * - Locks body scrolling and restores prior overflow style
 * - Isolates background landmarks with inert / aria-hidden while open
 */
export function useAccessibleDialog({
  isOpen,
  onClose,
  dialogRef,
  initialFocusRef,
  returnFocusRef,
}: UseAccessibleDialogOptions) {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    // Lock body scrolling cleanly and remember prior state
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Isolate main background landmark from screen readers and pointer/keyboard focus
    const isolatedNodes: Array<{ el: HTMLElement; hadAriaHidden: string | null; hadInert: boolean }> = [];
    const mainLandmark = document.getElementById('main-content');
    const headerEl = document.querySelector('header');
    const footerEl = document.querySelector('footer');
    [mainLandmark, headerEl, footerEl].forEach((node) => {
      if (node && node instanceof HTMLElement && !node.contains(dialogRef.current)) {
        const el = node as HTMLElement & { inert: boolean };
        isolatedNodes.push({
          el,
          hadAriaHidden: el.getAttribute('aria-hidden'),
          hadInert: Boolean(el.inert),
        });
        el.setAttribute('aria-hidden', 'true');
        el.inert = true;
      }
    });

    // Move initial focus inside dialog on next frame so mount finishes
    const focusFrame = window.requestAnimationFrame(() => {
      const container = dialogRef.current;
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else if (container) {
        const focusables = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          container.focus();
        }
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab') {
        const container = dialogRef.current;
        if (!container) return;
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);

        if (focusables.length === 0) {
          event.preventDefault();
          container.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !container.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !container.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;

      isolatedNodes.forEach(({ el, hadAriaHidden, hadInert }) => {
        if (hadAriaHidden === null) {
          el.removeAttribute('aria-hidden');
        } else {
          el.setAttribute('aria-hidden', hadAriaHidden);
        }
        (el as HTMLElement & { inert: boolean }).inert = hadInert;
      });

      const restoreTarget = returnFocusRef?.current ?? previousFocusRef.current;
      if (restoreTarget && typeof restoreTarget.focus === 'function' && restoreTarget.isConnected) {
        restoreTarget.focus();
      }
      previousFocusRef.current = null;
    };
  }, [isOpen, dialogRef, initialFocusRef, returnFocusRef]);
}
