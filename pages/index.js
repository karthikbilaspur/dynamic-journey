// pages/index.js
'use client'; // Required for App Router components using hooks/browser APIs

import Head from 'next/head';
import { useRef } from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import { GameState } from '../utils/constants';

// Components
import { GameAudio } from '../components/audio/AudioPlayer';
import GameLayout from '../components/layout/GameLayout';
import GameArea from '../components/game/GameArea';
import GameControlsPanel from '../components/game/GameControlsPanel';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import StartGameModal from '../components/modals/StartGameModal';
import GameOverModal from '../components/modals/GameOverModal';
import PauseGameModal from '../components/modals/PauseGameModal';

// --- Main Game Component ---
export default function Game() {
    const gameAreaRef = useRef(null); // Ref for the main game area div

    // Use the custom game logic hook
    const {
        gameState, score, health, powerupCount, powerupActive,
        explorerPos, gemPos, rockPos, powerupCollectiblePos, enemyPos,
        currentDirection, isMoving, explorerHit,
        isDarkMode, message,
        explorerRef, gemRef, rockRef, powerupCollectibleRef, enemyRef, audioRefs,
        startGame, pauseGame, resumeGame, restartGame,
        activatePowerup, changeEnvironment, toggleDarkMode,
    } = useGameLogic(gameAreaRef);

    // Dynamic class for explorer based on state
    const explorerClassName = `character ${explorerHit? 'hit' : ''} ${isMoving? 'walk' : 'idle'} ${currentDirection}`;

    return (
        <>
            <Head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
                <title>Dynamic Journey: The Explorer&apos;s Quest</title>
                <meta name="description" content="Embark on a Dynamic Journey: The Explorer&apos;s Quest! A fun web game built with HTML, CSS, and JavaScript, featuring animations, transitions, sprites, and responsive design." />
                <meta name="keywords" content="game, nextjs, react, html, css, javascript, web game, sprite, animation, dynamic, responsive, bootstrap" />
                <meta name="author" content="Your Name/Meta AI" />
                <meta property="og:title" content="Dynamic Journey: The Explorer&apos;s Quest" />
                <meta property="og:description" content="Embark on a Dynamic Journey: The Explorer&apos;s Quest! A fun web game built with HTML, CSS, and JavaScript." />
                <meta property="og:type" content="website" />
                <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🗺️</text></svg>" />
            </Head>

            {/* Global Audio Elements */}
            <GameAudio audioRefs={audioRefs} />

            <GameLayout
                gameState={gameState}
                score={score} health={health} powerupCount={powerupCount} powerupActive={powerupActive}
                isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}
                changeEnvironment={changeEnvironment} activatePowerup={activatePowerup}
                showLoadingOverlay={showLoadingOverlay} pauseGame={pauseGame} resumeGame={resumeGame}
            >
                {/* Main Game Content within the layout */}
                <GameArea
                    ref={gameAreaRef}
                    explorerRef={explorerRef} gemRef={gemRef} rockRef={rockRef}
                    powerupCollectibleRef={powerupCollectibleRef} enemyRef={enemyRef}
                    explorerPos={explorerPos} gemPos={gemPos} rockPos={rockPos}
                    powerupCollectiblePos={powerupCollectiblePos} enemyPos={enemyPos}
                    explorerClassName={explorerClassName} powerupActive={powerupActive}
                    message={message} // Pass message directly to GameArea to position relative to game-area
                />

                <GameControlsPanel isPlaying={gameState === GameState.PLAYING} />

                <LoadingOverlay gameState={gameState} />
            </GameLayout>

            {/* Modals - Rendered outside GameLayout but within the main component */}
            <StartGameModal gameState={gameState} startGame={startGame} />
            <GameOverModal gameState={gameState} score={score} restartGame={restartGame} />
            <PauseGameModal gameState={gameState} resumeGame={resumeGame} />
        </>
    );
}