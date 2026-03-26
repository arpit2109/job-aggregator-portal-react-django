import React, { useState } from 'react';

const EXPERIENCE_OPTIONS = [
    { value: '', label: 'Any Experience' },
    { value: 'Fresher', label: 'Fresher (0 Years)' },
    { value: '1-3 Years', label: '1-3 Years' },
    { value: '3-5 Years', label: '3-5 Years' },
    { value: '5-10 Years', label: '5-10 Years' },
    { value: '10+ Years', label: '10+ Years' },
];

export default function SearchForm({ onSearch, isLoading }) {
    const [formData, setFormData] = useState({
        designation: '',
        location: '',
        experience: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.designation.trim()) {
            alert('Please enter a designation');
            return;
        }
        onSearch(formData);
    };

    const handleReset = () => {
        setFormData({ designation: '', location: '', experience: '' });
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <h2 className="search-form__title">
                🔍 Search for Jobs
            </h2>

            <div className="search-form__grid">
                <div className="form-group">
                    <label className="form-group__label" htmlFor="designation">
                        Designation *
                    </label>
                    <input
                        type="text"
                        id="designation"
                        name="designation"
                        className="form-group__input"
                        placeholder="e.g., Python Developer, Data Analyst"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-group__label" htmlFor="location">
                        City / Location
                    </label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        className="form-group__input"
                        placeholder="e.g., Ahmedabad, Bangalore"
                        value={formData.location}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-group__label" htmlFor="experience">
                        Experience Level
                    </label>
                    <select
                        id="experience"
                        name="experience"
                        className="form-group__select"
                        value={formData.experience}
                        onChange={handleChange}
                    >
                        {EXPERIENCE_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="search-form__actions">
                <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="loading__spinner" style={{ width: 20, height: 20, borderWidth: 2 }}></span>
                            Searching...
                        </>
                    ) : (
                        <>🚀 Search Jobs</>
                    )}
                </button>

                <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleReset}
                    disabled={isLoading}
                >
                    ↺ Reset
                </button>
            </div>
        </form>
    );
}
