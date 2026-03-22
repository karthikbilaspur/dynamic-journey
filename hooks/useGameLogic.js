// hooks/useGameLogic.js
import { useState, useEffect, useRef, useCallback } from 'react';
import {
    explorerSpeed, enemySpeed, powerupDurationSec, gameLoopInterval,
    initialHealth, initialPowerupCount, gemScore, rockDamage, enemyDamage, enemyHitCooldown,
    GameState, environmentGradients, darkEnvironmentGradients,
} from '../utils/constants';

// Simple collision utility function
const isColliding = (rect1, rect2) => {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
};

// Custom hook for game logic
export const useGameLogic = (gameAreaRef) => {
    // --- Game State Variables ---
    const [gameState, setGameState] = useState(GameState.START_SCREEN);
    const [score, setScore] = useState(0);
    const [health, setHealth] = useState(initialHealth);
    const [powerupCount, setPowerupCount] = useState(initialPowerupCount);
    const [powerupActive, setPowerupActive] = useState(false);
    const [explorerPos, setExplorerPos] = useState({ x: 50, y: 50 }); // % position
    const [gemPos, setGemPos] = useState({ x: 0, y: 0 });
    const [rockPos, setRockPos] = useState({ x: 0, y: 0 });
    const [powerupCollectiblePos, setPowerupCollectiblePos] = useState({ x: 0, y: 0 });
    const [enemyPos, setEnemyPos] = useState({ x: 0, y: 0 });
    const [currentDirection, setCurrentDirection] = useState('down');
    const [isMoving, setIsMoving] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [environmentBackground, setEnvironmentBackground] = useState('');
    const [message, setMessage] = useState(null); // For floating text messages
    const [explorerHit, setExplorerHit] = useState(false); // Visual hit feedback

    // --- Refs for Game Elements & Loop ---
    const explorerRef = useRef(null);
    const gemRef = useRef(null);
    const rockRef = useRef(null);
    const powerupCollectibleRef = useRef(null);
    const enemyRef = useRef(null);
    const gameLoopId = useRef(null);
    const powerupTimerId = useRef(null);
    const enemyHitCooldownTimer = useRef(null);
    const keysPressed = useRef({}); // Tracks pressed keys

    // --- Refs for Audio (will be passed from parent) ---
    const audioRefs = useRef({});

    // --- Utility Functions ---

    // Sets message state, which ScoreMessage component will render
    const showFloatingMessage = useCallback((text, type, x, y) => {
        setMessage({ text, type, x, y });
        // Clear message after animation (1.5s from CSS)
        setTimeout(() => setMessage(null), 1400);
    }, []);

    // Helper to get element rect relative to game area
    const getRect = useCallback((elementRef) => {
        if (!gameAreaRef.current ||!elementRef?.current) return null;
        const gameAreaRect = gameAreaRef.current.getBoundingClientRect();
        const elementRect = elementRef.current.getBoundingClientRect();

        return {
            x: elementRect.left - gameAreaRect.left,
            y: elementRect.top - gameAreaRect.top,
            width: elementRect.width,
            height: elementRect.height,
        };
    }, [gameAreaRef]);

    // Place an element randomly without overlapping crucial elements
    const placeRandomly = useCallback((elementRef, excludeRefs = [], maxAttempts = 100) => {
        if (!gameAreaRef.current ||!elementRef?.current) return { x: 0, y: 0 };

        const gameAreaRect = gameAreaRef.current.getBoundingClientRect();
        const elementRect = elementRef.current.getBoundingClientRect();

        let placed = false;
        let attempts = 0;
        let newX_px = 0, newY_px = 0;

        // Ensure elements don't spawn partially off-screen
        const maxSpawnX_px = gameAreaRect.width - elementRect.width;
        const maxSpawnY_px = gameAreaRect.height - elementRect.height;

        while (!placed && attempts < maxAttempts) {
            newX_px = Math.random() * maxSpawnX_px;
            newY_px = Math.random() * maxSpawnY_px;

            const potentialRect = {
                x: newX_px,
                y: newY_px,
                width: elementRect.width,
                height: elementRect.height
            };

            let overlap = false;
            for (const ref of excludeRefs) {
                if (ref?.current) {
                    const excludeRect = ref.current.getBoundingClientRect();
                    // Convert excludeRect to be relative to gameArea as well
                    const excludeRectRelative = {
                        x: excludeRect.left - gameAreaRect.left,
                        y: excludeRect.top - gameAreaRect.top,
                        width: excludeRect.width,
                        height: excludeRect.height
                    };
                    if (isColliding(potentialRect, excludeRectRelative)) {
                        overlap = true;
                        break;
                    }
                }
            }

            if (!overlap) {
                placed = true;
            }
            attempts++;
        }
        // Return percentage positions
        return { x: (newX_px / gameAreaRect.width) * 100, y: (newY_px / gameAreaRect.height) * 100 };
    }, [gameAreaRef]);

    // Update element's style (percentage)
    const updateElementPositionStyle = useCallback((elementRef, x, y) => {
        if (!gameAreaRef.current ||!elementRef?.current) return { x: 0, y: 0 };

        const gameAreaRect = gameAreaRef.current.getBoundingClientRect();
        const elementRect = elementRef.current.getBoundingClientRect();

        // Calculate half width/height in percentage relative to gameArea
        const halfWidthP = (elementRect.width / 2) / gameAreaRect.width * 100;
        const halfHeightP = (elementRect.height / 2) / gameAreaRect.height * 100;

        // Clamp to ensure element stays fully within bounds
        const xMin = halfWidthP;
        const xMax = 100 - halfWidthP;
        const yMin = halfHeightP;
        const yMax = 100 - halfHeightP;

        const clampedX = Math.max(xMin, Math.min(xMax, x));
        const clampedY = Math.max(yMin, Math.min(yMax, y));
        
        // Direct DOM manipulation for performance in game loop
        elementRef.current.style.left = `${clampedX}%`;
        elementRef.current.style.top = `${clampedY}%`;

        return { x: clampedX, y: clampedY };
    }, [gameAreaRef]);

    // --- Game Logic Functions ---

    const placeAllGameElements = useCallback(() => {
        // Place explorer first
        const explorerStartPos = updateElementPositionStyle(explorerRef, 50, 50);
        setExplorerPos(explorerStartPos); // Update state with clamped value

        // Then place others, avoiding explorer
        setGemPos(placeRandomly(gemRef, [explorerRef]));
        setRockPos(placeRandomly(rockRef, [explorerRef, gemRef]));
        setPowerupCollectiblePos(placeRandomly(powerupCollectibleRef, [explorerRef, gemRef, rockRef]));
        setEnemyPos(placeRandomly(enemyRef, [explorerRef, gemRef, rockRef, powerupCollectibleRef]));
    }, [placeRandomly, updateElementPositionStyle]);

    const checkCollisions = useCallback(() => {
        if (!explorerRef.current ||!gemRef.current ||!rockRef.current ||!powerupCollectibleRef.current ||!enemyRef.current) return;

        const explorerRect = getRect(explorerRef);
        const gemRect = getRect(gemRef);
        const rockRect = getRect(rockRef);
        const powerupCollectibleRect = getRect(powerupCollectibleRef);
        const enemyRect = getRect(enemyRef);

        if (!explorerRect ||!gemRect ||!rockRect ||!powerupCollectibleRect ||!enemyRect) return;

        // Gem collision
        if (isColliding(explorerRect, gemRect)) {
            setScore(prev => prev + gemScore);
            showFloatingMessage(`+${gemScore}`, 'plus', explorerPos.x, explorerPos.y);
            setGemPos(placeRandomly(gemRef, [explorerRef, rockRef, powerupCollectibleRef, enemyRef]));
            audioRefs.current.collect?.play();
        }

        // Power-up Collectible collision
        if (isColliding(explorerRect, powerupCollectibleRect)) {
            setPowerupCount(prev => prev + 1);
            showFloatingMessage('+1 Power-up', 'powerup', explorerPos.x, explorerPos.y);
            setPowerupCollectiblePos(placeRandomly(powerupCollectibleRef, [explorerRef, gemRef, rockRef, enemyRef]));
            audioRefs.current.powerup?.play(); // Play a distinct sound for collecting power-up
        }

        // Obstacle (Rock) collision
        if (isColliding(explorerRect, rockRect)) {
            if (!powerupActive) {
                setHealth(prev => prev - rockDamage);
                showFloatingMessage(`-${rockDamage} Health`, 'minus', explorerPos.x, explorerPos.y);
                setExplorerHit(true); // Trigger hit animation
                setTimeout(() => setExplorerHit(false), 200); // Reset after 200ms
                audioRefs.current.hit?.play();
            } else {
                showFloatingMessage('Blocked!', 'powerup', explorerPos.x, explorerPos.y);
            }
            setRockPos(placeRandomly(rockRef, [explorerRef, gemRef, powerupCollectibleRef, enemyRef]));
        }

        // Enemy (Slime) collision
        if (isColliding(explorerRect, enemyRect)) {
            // Implement a cooldown for enemy hits to prevent instant death
            if (!enemyHitCooldownTimer.current) {
                if (!powerupActive) {
                    setHealth(prev => prev - enemyDamage);
                    showFloatingMessage(`-${enemyDamage} Health`, 'minus', explorerPos.x, explorerPos.y);
                    setExplorerHit(true);
                    setTimeout(() => setExplorerHit(false), 200);
                    audioRefs.current.hit?.play();
                } else {
                    showFloatingMessage('Repelled!', 'powerup', explorerPos.x, explorerPos.y);
                }
                // Set cooldown
                enemyHitCooldownTimer.current = setTimeout(() => {
                    enemyHitCooldownTimer.current = null;
                }, enemyHitCooldown);
            }
        }
    }, [powerupActive, explorerPos, getRect, placeRandomly, showFloatingMessage, audioRefs]);

    // Game Loop - main update function
    const gameLoop = useCallback(() => {
        if (gameState!== GameState.PLAYING) return;

        let deltaX = 0;
        let deltaY = 0;

        if (keysPressed.current['ArrowUp'] || keysPressed.current['w']) deltaY -= explorerSpeed;
        if (keysPressed.current['ArrowDown'] || keysPressed.current['s']) deltaY += explorerSpeed;
        if (keysPressed.current['ArrowLeft'] || keysPressed.current['a']) deltaX -= explorerSpeed;
        if (keysPressed.current['ArrowRight'] || keysPressed.current['d']) deltaX += explorerSpeed;

        let explorerMoved = (deltaX!== 0 || deltaY!== 0);
        setIsMoving(explorerMoved);

        // Update explorer position
        setExplorerPos(prevPos => {
            const newX = prevPos.x + deltaX;
            const newY = prevPos.y + deltaY;
            // Update the actual DOM element's position directly for smoother animation
            const clampedPos = updateElementPositionStyle(explorerRef, newX, newY);
            return clampedPos; // Return clamped values for state
        });

        // Determine new direction for sprite
        if (explorerMoved) {
            let newDirection = currentDirection;
            if (deltaY < 0) newDirection = 'up';
            else if (deltaY > 0) newDirection = 'down';
            else if (deltaX < 0) newDirection = 'left';
            else if (deltaX > 0) newDirection = 'right';
            setCurrentDirection(newDirection);
        }

        // Enemy AI: Simple chase behavior
        setEnemyPos(prevEnemyPos => {
            let enemyDeltaX = 0;
            let enemyDeltaY = 0;

            const currentExplorerX = explorerRef.current? parseFloat(explorerRef.current.style.left) : explorerPos.x;
            const currentExplorerY = explorerRef.current? parseFloat(explorerRef.current.style.top) : explorerPos.y;

            if (currentExplorerX < prevEnemyPos.x) enemyDeltaX = -enemySpeed;
            else if (currentExplorerX > prevEnemyPos.x) enemyDeltaX = enemySpeed;

            if (currentExplorerY < prevEnemyPos.y) enemyDeltaY = -enemySpeed;
            else if (currentExplorerY > prevEnemyPos.y) enemyDeltaY = enemySpeed;
            
            const newX = prevEnemyPos.x + enemyDeltaX;
            const newY = prevEnemyPos.y + enemyDeltaY;
            
            const clampedPos = updateElementPositionStyle(enemyRef, newX, newY);
            return clampedPos;
        });

        checkCollisions();

        if (health <= 0) {
            endGame();
        }
    // eslint-disable-next-line react-hooks/immutability
    }, [gameState, checkCollisions, health, updateElementPositionStyle, currentDirection, explorerPos.x, explorerPos.y, endGame]);

    // --- Game State Transitions ---

    const startGame = useCallback(() => {
        setGameState(GameState.PLAYING);
        setScore(0);
        setHealth(initialHealth);
        setPowerupCount(initialPowerupCount);
        setExplorerPos({ x: 50, y: 50 });
        setCurrentDirection('down');
        setPowerupActive(false);
        setExplorerHit(false);
        clearTimeout(powerupTimerId.current);
        clearTimeout(enemyHitCooldownTimer.current);
        
        placeAllGameElements(); // Initial placement of all items and enemy

        audioRefs.current.backgroundMusic?.play().catch(e => console.error("Background music failed to play:", e));
    }, [placeAllGameElements, audioRefs]);

    const pauseGame = useCallback(() => {
        if (gameState!== GameState.PLAYING) return;
        setGameState(GameState.PAUSED);
        audioRefs.current.backgroundMusic?.pause();
    }, [gameState, audioRefs]);

    const resumeGame = useCallback(() => {
        if (gameState!== GameState.PAUSED) return;
        setGameState(GameState.PLAYING);
        audioRefs.current.backgroundMusic?.play().catch(e => console.error("Background music failed to play:", e));
    }, [gameState, audioRefs]);

    const endGame = useCallback(() => {
        if (gameState === GameState.GAME_OVER) return; // Prevent multiple calls
        setGameState(GameState.GAME_OVER);
        audioRefs.current.backgroundMusic?.pause();
        audioRefs.current.gameOver?.play();
        
        // Update high score in local storage
        const currentHighScore = localStorage.getItem('explorerQuestHighScore') || 0;
        if (score > parseInt(currentHighScore)) {
            localStorage.setItem('explorerQuestHighScore', score.toString());
        }
    }, [gameState, score, audioRefs]);

    const restartGame = useCallback(() => {
        startGame();
    }, [startGame]);

    // --- Power-up Activation ---
    const activatePowerup = useCallback(() => {
        if (powerupCount > 0 &&!powerupActive && gameState === GameState.PLAYING) {
            setPowerupCount(prev => prev - 1);
            setPowerupActive(true);
            audioRefs.current.powerup?.play(); // Play activation sound

            powerupTimerId.current = setTimeout(() => {
                setPowerupActive(false);
            }, powerupDurationSec * 1000);
        }
    }, [powerupCount, powerupActive, gameState, audioRefs]);

    // --- Environment / Dark Mode ---
    const changeEnvironment = useCallback(() => {
        const currentGradients = isDarkMode? darkEnvironmentGradients : environmentGradients;
        const randomGradient = currentGradients[Math.floor(Math.random() * currentGradients.length)];
        setEnvironmentBackground(`linear-gradient(135deg, ${randomGradient[0]}, ${randomGradient[1]})`);
        showFloatingMessage('New Environment!', 'info', 50, 50);
    }, [isDarkMode, showFloatingMessage]);

    const toggleDarkMode = useCallback(() => {
        setIsDarkMode(prev => {
            const newMode =!prev;
            localStorage.setItem('darkModeEnabled', newMode.toString());
            document.body.classList.toggle('dark-mode', newMode);
            // Update environment to match new theme
            const currentGradients = newMode? darkEnvironmentGradients : environmentGradients;
            setEnvironmentBackground(`linear-gradient(135deg, ${currentGradients[0][0]}, ${currentGradients[0][1]})`);
            return newMode;
        });
    }, []);

    // --- Effect Hooks ---

    // Game Loop Effect
    useEffect(() => {
        if (gameState === GameState.PLAYING) {
            gameLoopId.current = setInterval(gameLoop, gameLoopInterval);
        } else {
            clearInterval(gameLoopId.current);
        }
        return () => {
            clearInterval(gameLoopId.current);
            clearTimeout(powerupTimerId.current);
            clearTimeout(enemyHitCooldownTimer.current);
        };
    }, [gameState, gameLoop]);

    // Keyboard Event Listeners
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (gameState === GameState.PLAYING) pauseGame();
                else if (gameState === GameState.PAUSED) resumeGame();
            } else if ((e.key === 'p' || e.key === 'P') && gameState === GameState.PLAYING) {
                activatePowerup();
            }

            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
                e.preventDefault(); // Prevent default browser scrolling
                keysPressed.current[e.key.toLowerCase()] = true;
            }
        };

        const handleKeyUp = (e) => {
            keysPressed.current[e.key.toLowerCase()] = false;
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keyup', handleKeyUp);
        };
    }, [gameState, pauseGame, resumeGame, activatePowerup]);

    // Initial dark mode check
    useEffect(() => {
        const savedDarkMode = localStorage.getItem('darkModeEnabled');
        if (savedDarkMode === 'true') {
            setIsDarkMode(true);
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, []);

    // --- Return values from hook ---
    return {
        // State
        gameState, setGameState, score, health, powerupCount, powerupActive,
        explorerPos, gemPos, rockPos, powerupCollectiblePos, enemyPos,
        currentDirection, isMoving, explorerHit,
        isDarkMode, environmentBackground, message,

        // Refs
        explorerRef, gemRef, rockRef, powerupCollectibleRef, enemyRef, audioRefs,

        // Actions
        startGame, pauseGame, resumeGame, endGame, restartGame,
        activatePowerup, changeEnvironment, toggleDarkMode,
        showFloatingMessage, // Expose for specific UI interactions

        // Other
        getRect, // Might be useful for child components
    };
};