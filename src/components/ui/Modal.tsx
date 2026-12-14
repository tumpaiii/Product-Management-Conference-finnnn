import React, { useEffect, useRef } from 'react';
import { cn } from '@/components/ui/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  className?: string;
  labelledBy?: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, className, labelledBy = 'dialog-title', children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="detail-dialog"
      className={cn(className)}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <button type="button" className="close-dialog" aria-label="Close dialog" onClick={onClose}>
        ×
      </button>
      <div id="dialog-content">{children}</div>
    </dialog>
  );
}
