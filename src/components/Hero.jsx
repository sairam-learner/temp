import React, { useState } from 'react';
import './Hero.css';

const Hero = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchTerm, category);
    };

    return (
        <section className="hero">
            <div className="container">
                <h1>Welcome to IEEE <strong>Xplore</strong></h1>
                <p>Discover the world's highest quality technical literature in engineering and technology.</p>

                <form className="search-container" onSubmit={handleSearch}>
                    <div className="search-box">
                        <select
                            className="search-dropdown"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="All">All</option>
                            <option value="Books">Books</option>
                            <option value="Conferences">Conferences</option>
                            <option value="Journals">Journals</option>
                        </select>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search 6,000,000+ items"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="search-btn">
                            SEARCH
                        </button>
                    </div>
                    <div className="hero-stats">
                        Updates: New content added daily
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Hero;
