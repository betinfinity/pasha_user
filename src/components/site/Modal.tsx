import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';
import './Modal.css';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  /** For longer content, such as an offer and its terms. */
  wide?: boolean;
  /** Adds an X and a line beside the title. */
  closeButton?: boolean;
  children: ReactNode;
}

/** Native <dialog>: focus trapping and Esc come from the browser. */
export function Modal({
  open,
  title,
  onClose,
  wide = false,
  closeButton = false,
  children,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const { t } = useTranslation('site');
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={cn('modal', wide && 'modal-wide')}
      aria-labelledby={id}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      <div className="modal-body">
        {closeButton ? (
          <div className="flex items-center justify-between gap-4 border-b border-control pb-3">
            <h2 id={id} className="text-xl md:text-xl">
              {title}
            </h2>
            <button
              type="button"
              className="-mr-2 grid size-10 place-items-center rounded-lg hover:bg-sunk"
              aria-label={t('games.close')}
              onClick={onClose}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <h2 id={id}>{title}</h2>
        )}
        {children}
      </div>
    </dialog>
  );
}
