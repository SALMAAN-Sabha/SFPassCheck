import React from 'react';

interface StrengthMeterProps {
    score: number; // 0 to 100
    label: string;
}

const StrengthMeter: React.FC<StrengthMeterProps> = ({ score, label }) => {
    // Determine color based on score
    let color = 'var(--meter-weak)';
    if (score >= 80) color = 'var(--meter-excellent)';
    else if (score >= 60) color = 'var(--meter-strong)';
    else if (score >= 40) color = 'var(--meter-good)';
    else if (score >= 20) color = 'var(--meter-fair)';

    return (
        <div className="strength-meter">
            <div className="strength-label">
                <span>Strength</span>
                <strong style={{ color }}>{label}</strong>
            </div>
            <div className="meter-bar-bg">
                <div
                    className="meter-bar-fill"
                    style={{ width: `${score}%`, backgroundColor: color }}
                />
            </div>
        </div>
    );
};

export default StrengthMeter;
