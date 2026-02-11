import React, { useState } from 'react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item" style={{
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '1rem',
            paddingBottom: '1rem',
            textAlign: 'left'
        }}>
            <div
                className="faq-question"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    fontWeight: '600',
                    color: isOpen ? 'var(--primary-color)' : '#fff',
                    fontSize: '1.1rem',
                    transition: 'color 0.3s'
                }}
            >
                {question}
                <span style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s', color: 'var(--secondary-color)' }}>
                    ▼
                </span>
            </div>
            <div style={{
                maxHeight: isOpen ? '500px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.5s ease-out',
                opacity: isOpen ? 1 : 0.5
            }}>
                <div className="faq-answer" style={{
                    marginTop: '0.8rem',
                    color: '#ccc',
                    lineHeight: '1.6',
                    paddingRight: '1rem'
                }}>
                    {answer}
                </div>
            </div>
        </div>
    );
};

const FAQSection: React.FC = () => {
    const faqs = [
        {
            question: "Is my password sent to your servers?",
            answer: "No. All calculations (entropy, strength score, pattern matching) are performed locally in your browser using JavaScript. The only network request is to the 'Have I Been Pwned' API, and even then, we use k-Anonymity privacy protection: we only send the first 5 characters of your password's SHA-1 hash. Your full password never leaves your device."
        },
        {
            question: "What is the best way to remember passwords?",
            answer: "Don't! Use a Password Manager (like Bitwarden, 1Password, or Proton Pass). You only need to remember one strong Master Password, and the manager handles the rest, generating unique, complex passwords for every site you visit."
        },
        {
            question: "Why is 'Tr0ub4dor&3' a weak password?",
            answer: "Because it relies on 'leet speak' substitutions (0 for o, @ for a) which computers solved decades ago. It's also based on a common dictionary word. Hackers have rulesets that try every combination of these substitutions instantly."
        },
        {
            question: "What is a 'Passphrase'?",
            answer: "A passphrase is a sequence of random words (e.g., 'Correct Horse Battery Staple'). They are often stronger than complex short passwords because the search space for 4 random words is huge, yet they are easier for humans to type and remember."
        },
        {
            question: "Can I use this tool offline?",
            answer: "Yes! Once loaded, SFPassCheck runs entirely in your browser. You can disconnect your internet and test passwords safely (note: the Data Breach check requires internet)."
        }
    ];

    return (
        <section id="faq" className="section">
            <div className="card" style={{ textAlign: 'left', border: 'none', boxShadow: 'none', background: 'transparent', padding: '0' }}>
                <h2 style={{ color: 'var(--secondary-color)', fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>FAQ</h2>

                <div className="faq-list" style={{ marginTop: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
