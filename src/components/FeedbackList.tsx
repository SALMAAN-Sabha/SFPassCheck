import React from 'react';

interface FeedbackListProps {
    feedback: string[];
}

const FeedbackList: React.FC<FeedbackListProps> = ({ feedback }) => {
    if (feedback.length === 0) return null;

    return (
        <div className="feedback-list">
            <h3>Suggestions</h3>
            <ul>
                {feedback.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
};

export default FeedbackList;
