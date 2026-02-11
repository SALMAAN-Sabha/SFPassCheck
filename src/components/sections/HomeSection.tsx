import { useState, useEffect } from 'react';
import '../CrackTimeCard.css';
import '../PasswordGenerator.css';
import PasswordInput from '../PasswordInput';
import StrengthMeter from '../StrengthMeter';
import FeedbackList from '../FeedbackList';
import CrackTimeCard from '../CrackTimeCard';
import PasswordGenerator from '../PasswordGenerator';
import { calculateStrength, type StrengthResult } from '../../utils/scoring';
import { checkPwned } from '../../utils/hibp';
import { calculateCrackTime } from '../../utils/crackTime';

function HomeSection() {
    const [password, setPassword] = useState('');
    const [result, setResult] = useState<StrengthResult | null>(null);
    const [pwnedCount, setPwnedCount] = useState<number | null>(null);
    const [isCheckingPwned, setIsCheckingPwned] = useState(false);
    const [crackTimes, setCrackTimes] = useState<{ online: string; offline: string } | null>(null);

    useEffect(() => {
        const strength = calculateStrength(password);
        setResult(strength);
        setPwnedCount(null);

        if (password) {
            setCrackTimes(calculateCrackTime(strength.entropy));
        } else {
            setCrackTimes(null);
        }
    }, [password]);

    useEffect(() => {
        if (!password || password.length < 4) return;

        const timeoutId = setTimeout(async () => {
            setIsCheckingPwned(true);
            const count = await checkPwned(password);
            setPwnedCount(count);
            setIsCheckingPwned(false);
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [password]);

    return (
        <section id="home" className="section">
            <div className="card">
                <h1>SFPassCheck</h1>
                <p className="subtitle">Secure. Fast. Futuristic.</p>

                <PasswordInput value={password} onChange={setPassword} />

                {result && (
                    <>
                        <StrengthMeter score={result.score} label={result.label} />

                        {pwnedCount !== null && pwnedCount > 0 && (
                            <div className="pwned-warning">
                                ⚠️ Exposed in <strong>{pwnedCount.toLocaleString()}</strong> data breaches!
                            </div>
                        )}
                        {isCheckingPwned && <div className="checking-pwned">Checking breaches...</div>}

                        {crackTimes && (
                            <CrackTimeCard onlineTime={crackTimes.online} offlineTime={crackTimes.offline} />
                        )}

                        <FeedbackList feedback={result.feedback} />

                        <div className="entropy-display">
                            <small>Entropy: {result.entropy} bits</small>
                        </div>
                    </>
                )}

                <PasswordGenerator onSelect={setPassword} />
            </div>
        </section>
    );
}

export default HomeSection;
