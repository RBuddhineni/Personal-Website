import { eats } from "../content";

export default function Eats() {
  return (
    <div className="eats">
      {eats.map((photo) => (
        <img
          key={photo.name}
          src={`/images/eats/${photo.name}.jpg`}
          alt={photo.alt}
          loading="lazy"
          style={{ gridArea: photo.area, objectPosition: photo.position }}
        />
      ))}
    </div>
  );
}
