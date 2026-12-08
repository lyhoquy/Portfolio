type IconName =
  | "mail"
  | "grid"
  | "download"
  | "pin"
  | "menu"
  | "close"
  | "copy"
  | "check"
  | "linkedin"
  | "github";

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={`/assets/icons.svg#${name}`} />
    </svg>
  );
}
