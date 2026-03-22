// components/ui/Navbar.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faMountain, faSpinner, faBolt, faPlay, faPause, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { GameState } from '../../utils/constants';

const Navbar = ({
    isDarkMode, toggleDarkMode, changeEnvironment, activatePowerup, showLoadingOverlay,
    pauseGame, resumeGame, powerupCount, powerupActive, gameState
}) => {
    const isPlaying = gameState === GameState.PLAYING;
    const isPaused = gameState === GameState.PAUSED;

    return (
        <header className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />Dynamic Journey
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <button className="nav-link btn btn-link text-white-50" onClick={toggleDarkMode}>
                                <FontAwesomeIcon icon={isDarkMode? faMoon : faSun} className="me-1" />
                                <span className="d-lg-none">{isDarkMode? 'Toggle Light Mode' : 'Toggle Dark Mode'}</span>
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link btn btn-link text-white" onClick={changeEnvironment}>
                                <FontAwesomeIcon icon={faMountain} className="me-1" /> New Environment
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link btn btn-link text-white" onClick={activatePowerup} disabled={powerupCount === 0 || powerupActive ||!isPlaying}>
                                <FontAwesomeIcon icon={faBolt} className="me-1" /> Activate Power-up
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link btn btn-link text-white" onClick={showLoadingOverlay}>
                                <FontAwesomeIcon icon={faSpinner} className="me-1" /> Simulate Loading
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link btn btn-link text-white" onClick={isPaused? resumeGame : pauseGame} disabled={gameState!== GameState.PLAYING && gameState!== GameState.PAUSED}>
                                <FontAwesomeIcon icon={isPaused? faPlay : faPause} className="me-1" /> {isPaused? 'Resume' : 'Pause'}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;