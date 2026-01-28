import React from 'react';

const MockPage = ({ title }) => {
    return (
        <div className="container" style={{ padding: '60px 20px', textAlign: 'center', minHeight: '50vh' }}>
            <h2 style={{ color: 'var(--ieee-blue)', marginBottom: '20px' }}>{title}</h2>
            <p style={{ fontSize: '18px', color: '#666' }}>
                This feature is part of the simulation. In the real application, this would take you to the {title.toLowerCase()} page.
            </p>
            <button
                className="btn btn-primary"
                style={{ marginTop: '30px' }}
                onClick={() => window.history.back()}
            >
                Go Back
            </button>
        </div>
    );
};

export default MockPage;
