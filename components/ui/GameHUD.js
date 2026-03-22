// components/ui/GameHUD.js
import React, { useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faHeart, faBolt } from '@fortawesome/free-solid-svg-icons';
import { powerupDurationSec } from '../../utils/constants';

const GameHUD = ({ score, health, powerupCount, powerupActive }) => {
    const powerupTimerFillRef = useRef(null);

    useEffect(() => {
        if (powerupTimerFillRef.current) {
            if (powerupActive) {
                // Reset and restart animation for the fill
                powerupTimerFillRef.current.style.transition = 'none';
                powerupTimerFillRef.current.style.transform = 'scaleY(1)';
                requestAnimationFrame(() => {
                    if (powerupTimerFillRef.current) {
                        powerupTimerFillRef.current.style.transition = `transform ${powerupDurationSec}s linear`;
                        powerupTimerFillRef.current.style.transform = 'scaleY(0)';
                    }
                });
            } else {
                // Reset to full if not active
                powerupTimerFillRef.current.style.transition = 'none';
                powerupTimerFillRef.current.style.transform = 'scaleY(1)';
            }
        }
    }, [powerupActive]);

    const healthBarClassName = `health-bar-fill ${health > 50? '' : health > 20? 'warning' : 'danger'}`;

    return (
        <div className="game-ui position-absolute top-0 start-0 w-100 p-3 d-flex justify-content-between align-items-center">
            <div className="score-display badge bg-primary text-light p-3 fs-5">
                <FontAwesomeIcon icon={faStar} className="me-2" />Score: <span>{score}</span>
            </div>
            <div className="health-bar-container">
                <FontAwesomeIcon icon={faHeart} className="text-danger me-2" />
                <div className="health-bar-bg">
                    <div className={healthBarClassName} style={{ width: `${Math.max(0, health)}%` }}></div>
                </div>
                <span>{health}</span>%
            </div>
            <div className="powerup-inventory d-flex align-items-center">
                <FontAwesomeIcon icon={faBolt} className="me-2 text-warning" />
                <span className="badge bg-warning text-dark me-2">{powerupCount}</span>
                <div className={`powerup-timer ${powerupActive? 'active' : ''}`}>
                    <div className="powerup-timer-fill" ref={powerupTimerFillRef}></div>
                </div>
            </div>
        </div>
    );
};

export default GameHUD;