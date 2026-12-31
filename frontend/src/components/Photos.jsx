// Any image dropped into src/photos shows up here, sorted by filename.
const files = import.meta.glob("../photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  import: "default",
});
const photos = Object.keys(files).sort().map((path) => files[path]);

export default function Photos() {
  if (photos.length === 0) {
    return (
      <div className="photos" aria-label="Photos coming soon">
        {[1, 2, 3, 4, 5, 6].map((slot) => (
          <div key={slot} className="photo photo-empty" />
        ))}
      </div>
    );
  }

  return (
    <div className="photos">
      {photos.map((photo) => (
        <img key={photo} className="photo" src={photo} alt="" loading="lazy" />
      ))}
    </div>
  );
}
