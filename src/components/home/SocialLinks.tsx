import { IconLink } from "@/components/site/IconLink";
import { site } from "@/content/site";

const socials = [
  { key: "github", label: "GitHub", icon: <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1.01 1.72 2.64 1.23 3.28.94.1-.71.39-1.21.71-1.49-2.5-.29-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.7 10.7 0 0 1 5.65 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.06c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" /> },
  { key: "linkedin", label: "LinkedIn", icon: <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.35-.48-2.1-1.55-2.1-1.22 0-1.95.82-1.95 2.1V19h-3V9h2.88v1.35a3.45 3.45 0 0 1 3.07-1.66C17.75 8.69 19 10.09 19 12.72Z" /> },
  { key: "email", label: "Email", icon: <path d="M3 5h18v14H3z M3 6l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /> },
] as const;

export function SocialLinks() {
  return (
    <ul className="mt-4 flex gap-2" aria-label="Social links">
      {socials.map(({ key, label, icon }) => {
        const href = site.socialLinks[key];
        const graphic = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>;
        return (
          <li key={key}>
            <IconLink href={href} label={label}>{graphic}</IconLink>
          </li>
        );
      })}
    </ul>
  );
}
