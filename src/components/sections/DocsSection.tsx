import React from 'react';

const DocsSection: React.FC = () => {
    return (
        <section id="docs" className="section">
            <div className="card" style={{ textAlign: 'left', border: 'none', boxShadow: 'none', background: 'transparent', padding: '0' }}>
                <h2 style={{ color: 'var(--secondary-color)', fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Documentation</h2>

                <div style={{ display: 'grid', gap: '3rem', maxWidth: '800px', margin: '0 auto' }}>

                    <div className="doc-item">
                        <h3 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '1rem' }}>Understanding Password Entropy</h3>
                        <p style={{ color: '#ddd', lineHeight: '1.7', fontSize: '1.05rem' }}>
                            Entropy is a measure of randomness or "unpredictability" in your password, measured in bits.
                            Adding a single character exponentially increases security. For example:
                        </p>
                        <ul style={{ color: '#ccc', lineHeight: '1.6', marginTop: '0.5rem', marginLeft: '1.5rem' }}>
                            <li>A 8-character password (lowercase) has ~37 bits of entropy.</li>
                            <li>A 12-character password (mixed) has ~72 bits of entropy.</li>
                            <li>Every extra bit doubles the time it takes to crack!</li>
                        </ul>
                    </div>

                    <div className="doc-item">
                        <h3 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '1rem' }}>The Threat of Brute Force</h3>
                        <p style={{ color: '#ddd', lineHeight: '1.7', fontSize: '1.05rem' }}>
                            Modern GPUs (like the RTX 4090) can guess billions of passwords per second.
                            Hackers use "dictionaries" of common words and "rules" (like replacing 'a' with '@') to optimise these attacks.
                            SFPassCheck helps you visualize this threat by showing estimated crack times for different attack scenarios.
                        </p>
                    </div>

                    <div className="doc-item">
                        <h3 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '1rem' }}>Why 2FA is Critical</h3>
                        <p style={{ color: '#ddd', lineHeight: '1.7', fontSize: '1.05rem' }}>
                            Even the strongest password can be stolen via phishing or a server-side breach.
                            <strong>Two-Factor Authentication (2FA)</strong> adds a second layer of defense (like a code on your phone).
                            Always enable 2FA on important accounts (Email, Banking, Social Media).
                        </p>
                    </div>

                    <div className="doc-item">
                        <h3 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '1rem' }}>Avoiding Phishing</h3>
                        <p style={{ color: '#ddd', lineHeight: '1.7', fontSize: '1.05rem' }}>
                            Phishing sites look exactly like the real thing. Before typing your password:
                        </p>
                        <ul style={{ color: '#ccc', lineHeight: '1.6', marginTop: '0.5rem', marginLeft: '1.5rem' }}>
                            <li>Check the URL carefully (e.g., make sure it's <code>google.com</code>, not <code>g00gle.com</code>).</li>
                            <li>Use a Password Manager—it won't autofill your password on a fake site!</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DocsSection;
