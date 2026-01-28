import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockPapers } from '../data';
import './PaperDetail.css';

const PaperDetail = () => {
    const { id } = useParams();
    const paper = mockPapers.find(p => p.id === parseInt(id));
    const [activeSection, setActiveSection] = useState('abstract');

    if (!paper) {
        return <div className="container" style={{ padding: '50px' }}>Paper not found</div>;
    }

    return (
        <div className="paper-detail">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link> / <Link to="/">{paper.type}s</Link> / {paper.title}
                </div>

                <div className="detail-header">
                    <h1 className="detail-title">{paper.title}</h1>
                    <div className="meta-info">
                        <span><strong>Publisher: </strong>{paper.publisher}</span>
                        <span><strong>Cite This: </strong><Link to="#" onClick={(e) => e.preventDefault()}>Cite This</Link></span>
                        <span><strong>PDF: </strong><Link to="#" className="pdf-link">PDF</Link></span>
                    </div>

                    <div className="authors-list" style={{ marginBottom: '15px' }}>
                        <strong>Authors: </strong> {paper.authors}
                    </div>

                    <div style={{ fontSize: '14px', color: '#555' }}>
                        <em>Published in: {paper.publication} (Year: {paper.publicationYear})</em>
                    </div>

                    <div className="action-bar">
                        <button className="action-btn primary">PDF</button>
                        <button className="action-btn">Cite</button>
                        <button className="action-btn">Email</button>
                        <button className="action-btn">Print</button>
                        <button className="action-btn">Permissions</button>
                    </div>
                </div>

                <div className="detail-content">
                    <div className="sidebar">
                        <div className={`sidebar-item ${activeSection === 'abstract' ? 'active' : ''}`} onClick={() => setActiveSection('abstract')}>Abstract</div>
                        <div className={`sidebar-item ${activeSection === 'authors' ? 'active' : ''}`} onClick={() => setActiveSection('authors')}>Authors</div>
                        <div className={`sidebar-item ${activeSection === 'figures' ? 'active' : ''}`} onClick={() => setActiveSection('figures')}>Figures</div>
                        <div className={`sidebar-item ${activeSection === 'references' ? 'active' : ''}`} onClick={() => setActiveSection('references')}>References</div>
                        <div className={`sidebar-item ${activeSection === 'keywords' ? 'active' : ''}`} onClick={() => setActiveSection('keywords')}>Keywords</div>
                        <div className={`sidebar-item ${activeSection === 'metrics' ? 'active' : ''}`} onClick={() => setActiveSection('metrics')}>Metrics</div>
                    </div>

                    <div className="main-section">
                        {activeSection === 'abstract' && (
                            <>
                                <h2 className="section-head">Abstract</h2>
                                <div className="abstract-content">
                                    <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>{paper.fullAbstract || paper.abstract}</p>

                                    <h3>Published in:</h3>
                                    <p>{paper.publication}</p>

                                    <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div>
                                            <strong>Date of Conference:</strong><br />
                                            15-18 {paper.publicationYear}
                                        </div>
                                        <div>
                                            <strong>DOI:</strong><br />
                                            {paper.doi || '10.1109/XXX.2024.1234567'}
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeSection === 'authors' && (
                            <>
                                <h2 className="section-head">Authors</h2>
                                <div className="authors-detail">
                                    {paper.authors.split(',').map((author, idx) => (
                                        <div key={idx} style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
                                            <h3 style={{ color: 'var(--ieee-blue)' }}>{author.trim()}</h3>
                                            <p>Department of Electrical Engineering</p>
                                            <p>University of Technology</p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeSection === 'figures' && (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                <p>No figures available in this preview.</p>
                            </div>
                        )}

                        {activeSection === 'keywords' && (
                            <>
                                <h2 className="section-head">Keywords</h2>
                                <h3>IEEE Keywords</h3>
                                <div className="keywords-list">
                                    {paper.keywords && paper.keywords.map((k, i) => (
                                        <span key={i} className="keyword-tag">{k}</span>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeSection === 'metrics' && (
                            <>
                                <h2 className="section-head">Metrics</h2>
                                <div className="metrics-box">
                                    <div className="metric-item">
                                        <strong>{paper.metrics?.views || 0}</strong>
                                        <span>Total Downloads</span>
                                    </div>
                                    <div className="metric-item">
                                        <strong>{paper.metrics?.citations || 0}</strong>
                                        <span>Citations</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaperDetail;
