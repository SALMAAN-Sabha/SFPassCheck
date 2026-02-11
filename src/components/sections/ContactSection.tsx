import React from 'react';

const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="section">
            <div className="card" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
                <h2 style={{ color: 'var(--secondary-color)', fontSize: '2.5rem', marginBottom: '1rem' }}>Contact Me</h2>

                <div className="contact-info" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem',
                    alignItems: 'center',
                    marginTop: '2rem'
                }}>
                    <div className="contact-item">
                        <h3 style={{ margin: 0, color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</h3>
                        <a href="mailto:faris-@tutamail.com" style={{ fontSize: '1.2rem', color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>
                            faris-@tutamail.com
                        </a>
                    </div>

                    <div className="contact-item">
                        <h3 style={{ margin: 0, color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>LinkedIn</h3>
                        <a href="https://www.linkedin.com/in/salmaan-faris-shaik" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.2rem', color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>
                            Salmaan Faris Shaik
                        </a>
                    </div>

                    <div className="contact-item">
                        <h3 style={{ margin: 0, color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Portfolio</h3>
                        <a href="https://salmaanportfolio-9caa0.web.app/" target="_blank" rel="noopener noreferrer" style={{
                            fontSize: '1.2rem',
                            color: 'var(--primary-color)',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            border: '1px solid var(--primary-color)',
                            padding: '0.8rem 1.5rem',
                            borderRadius: '8px',
                            display: 'inline-block',
                            marginTop: '0.5rem'
                        }}>
                            Visit Portfolio Website
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
