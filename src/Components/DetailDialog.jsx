import { useId, useRef } from "react";
import useDialogFocus from "./useDialogFocus";

export default function DetailDialog({
  dialogId, opener, onClose, closeLabel, title, category, image, imageAlt,
  imageUnavailable, paragraphs, note, narration,
}) {
  const titleRef = useRef(null);
  const titleId = useId();
  const dialogRef = useDialogFocus(true, onClose, { modal: true, opener, initialFocusRef: titleRef });

  return (
    <dialog
      ref={dialogRef}
      data-cy={dialogId}
      aria-modal="true"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-black/10 bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-black/70 dark:border-white/15 dark:bg-[#151816] dark:text-white"
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 bg-white p-5 dark:bg-[#151816] sm:px-6">
        <div>
          <h2 ref={titleRef} tabIndex={-1} id={titleId} className="text-2xl font-normal">{title}</h2>
          {category && <p className="mt-1 text-sm">{category}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-neutral-950 px-4 text-sm font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          {closeLabel}
        </button>
      </div>
      <div className="space-y-4 px-5 pb-5 sm:px-6 sm:pb-6">
        {image ? (
          <img src={image} alt={imageAlt} className="mx-auto max-h-56 w-full rounded-xl object-contain" />
        ) : (
          imageUnavailable && <p className="text-sm text-neutral-600 dark:text-neutral-300">{imageUnavailable}</p>
        )}
        {narration}
        {note && <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-200">{note}</p>}
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line text-base leading-relaxed text-neutral-700 dark:text-neutral-200">
            {paragraph}
          </p>
        ))}
      </div>
    </dialog>
  );
}
