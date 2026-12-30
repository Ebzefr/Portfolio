import { ventures } from "@/data/ventures";
import { LooseBrick } from "./LegoBits";

/* Opens the Projects area: active businesses first, past engineering projects after. */
export default function Ventures() {
  return (
    <section id="project" className="ventures">
      <div className="work-inner">
        <span className="work-eyebrow">
          <span className="eyebrow-bricks" aria-hidden="true">
            <LooseBrick color="red" rx={-30} ry={34} size={0.55} />
          </span>
          Ventures
        </span>
        <h2 className="work-title">
          What I&rsquo;m building<span className="hero-dot">.</span>
        </h2>

        <div className="venture-grid">
          {ventures.map((v) => (
            <article key={v.id} className={`work-card venture${v.dark ? " work-card--dark" : ""}`}>
              <div className="work-media">
                <img src={v.display} alt={`${v.name} product screens`} loading="lazy" />
                <div className="work-meta">
                  <span className="work-type">
                    <i className={v.icon} aria-hidden="true"></i>
                    {v.role}
                  </span>
                  <span className={`venture-status${v.status === "Live product" ? " venture-status--live" : ""}`}>
                    {v.status}
                  </span>
                </div>
              </div>

              <div className="work-body">
                <div className="work-head">
                  <img className="work-logo" src={v.logo} alt="" loading="lazy" />
                  <h3 className="work-name">{v.name}</h3>
                </div>
                <p className="work-blurb">{v.blurb}</p>
                <ul className="work-tags" aria-label="Built with">
                  {v.tags.map(([label, color]) => (
                    <li key={label} className={`tag tag--${color}`}>
                      {label}
                    </li>
                  ))}
                </ul>
                {v.url && (
                  <a
                    className="lego-btn lego--white"
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit product website: ${v.name}`}
                  >
                    Visit product website
                    <i className="fas fa-arrow-right lego-btn-arrow" aria-hidden="true"></i>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
