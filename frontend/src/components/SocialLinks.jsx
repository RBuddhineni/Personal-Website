import { links } from "../content";

export default function SocialLinks() {
  return (
    <p className="social-links">
      <a href="mailto:rbuddhin@umich.edu">rbuddhin[at]umich[dot]edu</a>
      {links.map((link) => (
        <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  );
}
