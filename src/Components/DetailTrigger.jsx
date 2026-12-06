import { useText } from "../i18n/useText";

export default function DetailTrigger({ title, label, onClick, className = "", children, ...props }) {
  const t = useText();
  return (
    <button
      {...props}
      type="button"
      aria-haspopup="dialog"
      aria-label={label || t("common.detail.open", { title })}
      onClick={onClick}
      className={`min-h-11 min-w-11 ${className}`}
    >
      {children}
    </button>
  );
}
