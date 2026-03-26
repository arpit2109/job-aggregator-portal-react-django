import React from 'react';

export default function FiltersSidebar({ filters, onChange, onClear }) {
    return (
        <aside className="filters">
            <div className="filters__header">
                <h2 className="filters__title">Filters</h2>
                <button className="filters__clear" onClick={onClear}>Clear All</button>
            </div>

            <div className="filters__section">
                <h3 className="filters__section-title">Job Type</h3>
                <div className="filters__checkbox-group">
                    <label className="filters__checkbox">
                        <input
                            type="checkbox"
                            checked={filters.fullTime}
                            onChange={(e) => onChange({ ...filters, fullTime: e.target.checked })}
                        />
                        <span>Full-time</span>
                    </label>
                    <label className="filters__checkbox">
                        <input
                            type="checkbox"
                            checked={filters.contract}
                            onChange={(e) => onChange({ ...filters, contract: e.target.checked })}
                        />
                        <span>Contract</span>
                    </label>
                </div>
            </div>

            <div className="filters__section">
                <h3 className="filters__section-title">Experience</h3>
                <select
                    className="filters__select"
                    value={filters.experience}
                    onChange={(e) => onChange({ ...filters, experience: e.target.value })}
                >
                    <option value="">Any Level</option>
                    <option value="fresher">Fresher</option>
                    <option value="1-3">1-3 Years</option>
                    <option value="3-5">3-5 Years</option>
                    <option value="5+">5+ Years</option>
                </select>
            </div>

            <div className="filters__section">
                <h3 className="filters__section-title">Date Posted</h3>
                <div className="filters__radio-group">
                    <label className="filters__radio">
                        <input
                            type="radio"
                            name="datePosted"
                            value="24h"
                            checked={filters.datePosted === '24h'}
                            onChange={(e) => onChange({ ...filters, datePosted: e.target.value })}
                        />
                        <span>Last 24 hours</span>
                    </label>
                    <label className="filters__radio">
                        <input
                            type="radio"
                            name="datePosted"
                            value="7d"
                            checked={filters.datePosted === '7d'}
                            onChange={(e) => onChange({ ...filters, datePosted: e.target.value })}
                        />
                        <span>Last 7 days</span>
                    </label>
                </div>
            </div>
        </aside>
    );
}
