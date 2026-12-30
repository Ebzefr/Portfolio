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
            <article key={v.id} className={`venture venture--${v.id}`}>
              <div className="venture-media">
                <img src={v.display} alt={`${v.name} product screens`} loading="lazy" />
              </div>
              <div className="venture-body">
                <p className={`venture-status${v.status === "Live product" ? " venture-status--live" : ""}`}>
                  {v.status}
                </p>
                <div className="venture-head">
                  <img className="venture-logo" src={v.logo} alt="" loading="lazy" />
                  <div>
                    <h3 className="venture-name">{v.name}</h3>
                    <p className="venture-role">{v.role}</p>
                  </div>
                </div>
                <p className="venture-blurb">{v.blurb}</p>
                {v.url && (
                  <a
                    className="lego-btn lego--black"
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit the ${v.name} website`}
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
