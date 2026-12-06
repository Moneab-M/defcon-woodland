import { useId, useRef } from "react";
import useDialogFocus from "./useDialogFocus";

export default function DetailDialog({
  dialogId, opener, onClose, closeLabel, title, category, image, imageAlt,
  imageUnavailable, paragraphs, note, narration, largeImage = false,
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
      className={`m-auto max-h-[90dvh] w-[calc(100%-2rem)] ${largeImage ? "max-w-4xl" : "max-w-lg"} overflow-y-auto overscroll-contain rounded-2xl border woodland-detail woodland-surface p-0 shadow-2xl backdrop:bg-black/70`}
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 woodland-surface p-5 sm:px-6">
        <div>
          <h2 ref={titleRef} tabIndex={-1} id={titleId} className="text-2xl font-normal">{title}</h2>
          {category && <p className="mt-1 woodland-copy">{category}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full woodland-action px-4"
        >
          {closeLabel}
        </button>
      </div>
      <div className="space-y-4 px-5 pb-5 sm:px-6 sm:pb-6">
        {image ? (
          <img src={image} alt={imageAlt} className={`mx-auto ${largeImage ? "max-h-[55dvh]" : "max-h-56"} w-full rounded-xl object-contain`} />
        ) : (
          imageUnavailable && <p className="woodland-copy woodland-ink ">{imageUnavailable}</p>
        )}
        {narration}
        {note && <p className="woodland-copy woodland-line woodland-ink ">{note}</p>}
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line woodland-copy woodland-line woodland-ink ">
            {paragraph}
          </p>
        ))}
      </div>
    </dialog>
  );
}
