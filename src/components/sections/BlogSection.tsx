import React from 'react';

const BlogSection: React.FC = () => {
    const posts = [
        {
            id: 1,
            title: "Complexity vs. Length: The XKCD Method",
            date: "Feb 12, 2026",
            content: "For years, we were taught to make passwords like 'P@$$w0rd!'. It turns out, this is hard for humans to remember but easy for computers to guess. A better approach is the 'passphrase' method: combining 4 random English words, like 'correct horse battery staple'. This creates a password that is 25+ characters long, has massive entropy, and is trivial to recall.",
        },
        {
            id: 2,
            title: "Credential Stuffing: The Silent Killer",
            date: "Jan 28, 2026",
            content: "When a site like LinkedIn or Adobe gets breached, hackers don't just use those passwords there. They run bots that try those same email/password combinations on Netflix, Amazon, Uber, and thousands of other sites. This is why reusing a password even once compromises your entire digital identity.",
        },
        {
            id: 3,
            title: "The Death of the 90-Day Password Reset",
            date: "Jan 15, 2026",
            content: "Corporate policies often force users to change passwords every 90 days. NIST now advises AGAINST this. Why? Because users just change 'Password123' to 'Password124'. It forces predictable patterns. It is much better to have one very strong password that naturally persists, unless a compromise is suspected.",
        }
    ];

    return (
        <section id="blog" className="section">
            <div className="card" style={{ textAlign: 'left', border: 'none', boxShadow: 'none', background: 'transparent', padding: '0' }}>
                <h2 style={{ color: 'var(--secondary-color)', fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Security Blog</h2>

                <div className="blog-grid" style={{ display: 'grid', gap: '2rem', marginTop: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                    {posts.map(post => (
                        <article key={post.id} style={{
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '16px',
                            borderLeft: '4px solid var(--primary-color)',
                            textAlign: 'left',
                        }}>
                            <small style={{ color: '#aaa', fontWeight: 'bold' }}>{post.date}</small>
                            <h3 style={{ margin: '0.5rem 0 1rem', color: '#fff', fontSize: '1.4rem' }}>{post.title}</h3>
                            <p style={{ color: '#ccc', fontSize: '1rem', lineHeight: '1.6' }}>{post.content}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
