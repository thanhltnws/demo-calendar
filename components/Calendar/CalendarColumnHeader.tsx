import { HeaderProps } from "react-big-calendar";

export default function CalendarColumnHeader({ label }: HeaderProps) {
  return (
    <span className="block py-0.5 text-xs font-semibold uppercase tracking-wide text-surface-muted">
      {label}
    </span>
  );
}
