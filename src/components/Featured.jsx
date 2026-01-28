import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Featured.css';

const Featured = ({ papers, title = "Featured Content" }) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPaper, setSelectedPaper] = useState(null);

    const handleCite = (paper) => {
        setSelectedPaper(paper);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedPaper(null);
    };

    return (
        <section className="featured">
            <div className="container">
                <h2 className="section-title">{title}</h2>
                {papers.length === 0 ? (
                    <p>No results found matching your criteria.</p>
                ) : (
                    <div className="paper-grid">
                        {papers.map(paper => (
                            <div key={paper.id} className="paper-card">
                                <div className="paper-type">{paper.type}</div>
                                <h3 className="paper-title">
                                    <Link to={`/document/${paper.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        {paper.title}
                                    </Link>
                                </h3>
                                <div className="paper-authors">{paper.authors}</div>
                                <p className="paper-abstract">{paper.abstract}</p>
                                <div className="paper-actions">
                                    <button className="pdf-btn" onClick={() => alert(`Opening PDF for: ${paper.title}`)}>
                                        PDF
                                    </button>
                                    <button className="cite-btn" onClick={() => handleCite(paper)}>
                                        Cite
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {modalOpen && selectedPaper && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Cite This Paper</h3>
                        <div className="citation-text">
                            {selectedPaper.authors}, "{selectedPaper.title}," <em>IEEE Xplore</em>, {selectedPaper.publicationYear}.
                        </div>
                        <div className="modal-actions">
                            <button onClick={() => {
                                navigator.clipboard.writeText(`${selectedPaper.authors}, "${selectedPaper.title}," IEEE Xplore, ${selectedPaper.publicationYear}.`);
                                alert('Citation copied to clipboard!');
                            }}>Copy</button>
                            <button onClick={closeModal}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Featured;
