import { Link } from "react-router-dom";
import "./Portfolio.css";

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="portfolio-container">
        {/* Header */}
        <div className="portfolio-header">
          <h2 className="portfolio-title">BUILT PORTFOLIOS</h2>
          <p className="portfolio-subtitle">
            A testament to our commitment to structural integrity and architectural vision across various sectors.
          </p>
        </div>

        {/* 2-Column Main Layout Grid */}
        <div className="portfolio-grid">
          {/* Left Column: Tall Image */}
          <div className="portfolio-card card-tall">
            <img src="/assets/projects/apata-ibadan/01-exterior-front.jpg" alt="Renovated residential building, Apata Ibadan" />
            <div className="portfolio-tag tag-orange">RESIDENTIAL</div>
          </div>

          {/* Right Column: Stacked Grid */}
          <div className="portfolio-right-col">
            {/* Top Wide Image */}
            <div className="portfolio-card card-wide">
              <img src="/assets/projects/apata-ibadan/04-extension-works.jpg" alt="Residential extension works" />
              <div className="portfolio-tag tag-blue">RESIDENTIAL</div>
            </div>

            {/* Bottom Row (2 Images Side-by-Side) */}
            <div className="portfolio-bottom-row">
              <div className="portfolio-card card-small">
                <img src="/assets/projects/sango-ota/05-slab-reinforcement.jpg" alt="Reinforced concrete slab works" />
                <div className="portfolio-tag tag-dark">INDUSTRIAL</div>
              </div>

              <div className="portfolio-card card-small">
                <img src="/assets/projects/sango-ota/01-foundation-trench.jpg" alt="Foundation groundworks" />
                <div className="portfolio-tag tag-orange">INFRASTRUCTURE</div>
                <div className="portfolio-text-overlay">FOUNDATION WORKS</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="portfolio-action">
          <Link to="/projects" className="portfolio-btn">
            View Full Project Archive
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
