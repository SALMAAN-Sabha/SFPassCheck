import React from 'react';

interface CrackTimeCardProps {
    onlineTime: string;
    offlineTime: string;
}

const CrackTimeCard: React.FC<CrackTimeCardProps> = ({ onlineTime, offlineTime }) => {
    return (
        <div className="crack-time-card">
            <h3>Estimated Crack Time</h3>
            <div className="crack-time-grid">
                <div className="crack-scenario">
                    <span className="label">Online Attack</span>
                    <br />
                    <small>(1k guess/sec)</small>
                    <div className="value">{onlineTime}</div>
                </div>
                <div className="crack-scenario">
                    <span className="label">Offline Attack</span>
                    <br />
                    <small>(100 Billion guess/sec)</small>
                    <div className="value warning">{offlineTime}</div>
                </div>
            </div>
        </div>
    );
};

export default CrackTimeCard;
