"use client";

import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"] as const;

export default function HeroSearch() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Buy");

  return (
    <div className="search">
      <div className="search__tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={active === tab}
            className={`search__tab ${active === tab ? "search__tab--active" : ""}`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="search__card">
        <div className="search__field">
          <label htmlFor="property-type">Type</label>
          <select id="property-type" defaultValue="Residential">
            <option>Residential</option>
            <option>Commercial</option>
            <option>Plots</option>
          </select>
        </div>

        <span className="search__divider" aria-hidden="true" />

        <div className="search__field">
          <label htmlFor="property-where">Where</label>
          <input
            id="property-where"
            type="text"
            placeholder="Search by location, project, builder, PIN code, or ask AI..."
          />
        </div>

        <a href="#featured" className="btn btn--primary">
          Browse Properties
        </a>
      </div>
    </div>
  );
}
