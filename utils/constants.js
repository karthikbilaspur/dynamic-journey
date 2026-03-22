// utils/constants.js

export const explorerSpeed = 0.5; // % movement per frame
export const enemySpeed = 0.2; // % movement per frame for enemy
export const powerupDurationSec = 10; // seconds
export const gameLoopInterval = 16; // ms, ~60 FPS
export const initialHealth = 100;
export const initialPowerupCount = 0;
export const gemScore = 10;
export const rockDamage = 5;
export const enemyDamage = 10;
export const enemyHitCooldown = 500; // ms between enemy hits

export const environmentGradients = [
    ['#e0e0e0', '#c0c0c0'], // Default light
    ['#87CEEB', '#00BFFF'], // Sky blue
    ['#A2B29F', '#798C7F'], // Forest green
    ['#F4A460', '#CD853F'], // Desert orange
    ['#A9A9A9', '#778899'], // Rocky gray
    ['#8A2BE2', '#4B0082'] // Mystical purple
];
export const darkEnvironmentGradients = [
    ['#34495e', '#2c3e50'], // Default dark
    ['#1a5276', '#2e4053'], // Dark blue
    ['#283747', '#1c2833'], // Dark forest
    ['#6e2c00', '#3b0b0b'], // Dark desert
    ['#424949', '#212f3d'], // Dark rock
    ['#360033', '#0b0a0a'] // Dark mystical
];

export const GameState = {
    START_SCREEN: 'START_SCREEN',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER',
    LOADING: 'LOADING',
};

export const explorerSpriteConfig = {
    frameWidth: 32,
    frameHeight: 32,
    totalFrames: 8,
    imageUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/153174/female_spritesheet.png',
};

export const enemySpriteConfig = {
    frameWidth: 32,
    frameHeight: 32,
    totalFrames: 4, // Assuming slime has 4 frames
    imageUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/153174/slime.png',
};

// Audio URLs (replace with local paths if you download them)
export const AUDIO_URLS = {
    collect: "https://www.soundjay.com/buttons/beep-07.wav",
    hit: "https://www.soundjay.com/misc/fail-buzzer-01.wav",
    powerup: "https://www.soundjay.com/misc/magic-chime-01.wav",
    gameOver: "https://www.soundjay.com/misc/game-over-01.wav",
    backgroundMusic: "https://www.soundjay.com/ambient/ambient-background-1.mp3",
};