import { siteNavigation } from "@/content/navigation";

type NavLinksProps = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

export function NavLinks({
  className,
  linkClassName,
  onNavigate,
}: NavLinksProps) {
  return (
    <ul className={className}>
      {siteNavigation.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} onClick={onNavigate} className={linkClassName}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
