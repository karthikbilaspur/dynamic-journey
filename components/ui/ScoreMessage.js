// components/ui/ScoreMessage.js
import React from 'react';

const ScoreMessage = ({ text, type, x, y }) => {
    return (
        <div className={`score-message ${type}`} style={{ left: `${x}%`, top: `${y - 5}%` }}>
            {text}
        </div>
    );
};

export default ScoreMessage;