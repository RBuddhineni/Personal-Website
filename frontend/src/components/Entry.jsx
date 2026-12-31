// One row with a logo, used by Experience and Education.
export default function Entry({ logo, title, dates, company, location, children }) {
  return (
    <article className="entry">
      <img className="entry-logo" src={logo} alt="" width="56" height="56" />
      <div className="entry-body">
        <div className="entry-top">
          <h3>{title}</h3>
          <span className="entry-dates">{dates}</span>
        </div>
        <p className="entry-company">
          {company}
          {location && <span> · {location}</span>}
        </p>
        {children}
      </div>
    </article>
  );
}
