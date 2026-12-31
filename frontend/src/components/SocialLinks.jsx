import { links } from "../content";

export default function SocialLinks() {
  return (
    <p className="social-links">
      <span>rbuddhin[at]umich[dot]edu</span>
      {links.map((link) => (
        <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  );
}
