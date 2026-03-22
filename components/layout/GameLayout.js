// components/layout/GameLayout.js
import React from 'react';
import Navbar from '../ui/Navbar';
import Footer from './Footer';
import GameHUD from '../ui/GameHUD';
import { GameState } from '../../utils/constants';

const GameLayout = ({
    children, gameState, score, health, powerupCount, powerupActive,
    isDarkMode, toggleDarkMode, changeEnvironment, activatePowerup, showLoadingOverlay,
    pauseGame, resumeGame,
    powerupTimerRef // For direct DOM interaction
}) => {
    return (
        <>
            <Navbar
                isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}
                changeEnvironment={changeEnvironment} activatePowerup={activatePowerup}
                showLoadingOverlay={showLoadingOverlay} pauseGame={pauseGame} resumeGame={resumeGame}
                powerupCount={powerupCount} powerupActive={powerupActive} gameState={gameState}
            />

            <main className="container-fluid d-flex flex-column justify-content-center align-items-center vh-100 game-bg">
                {gameState!== GameState.START_SCREEN && (
                    <GameHUD
                        score={score} health={health} powerupCount={powerupCount}
                        powerupActive={powerupActive} powerupTimerRef={powerupTimerRef}
                    />
                )}
                {children} {/* This is where GameArea and other main content goes */}
            </main>

            <Footer />
        </>
    );
};

export default GameLayout;