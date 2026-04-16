
 Project Overview
A component-based 2D React/Next.js game built with Bootstrap + FontAwesome. Player collects gems/power-ups while avoiding rocks and slime enemies. All game logic lives in one custom hook; components are purely presentational.

 Architecture

```
_app.js → loads Bootstrap
   ↓
index.js → Game()
   ↓
useGameLogic() ← owns ALL state + game loop
   ↓
Components ← receive props, render UI
```

 Core Files

1. `useGameLogic.js` — Game Brain 
Manages `gameState`: START_SCREEN | PLAYING | PAUSED | GAME_OVER | LOADING

State: score, health, powerupCount, powerupActive, all entity positions as `%`, direction, darkMode, messages

Systems:
-Game Loop: 60fps `setInterval` when PLAYING. Handles movement, enemy AI, collisions, health
-Movement: WASD/Arrow keys via `keysPressed` ref. Positions clamped to bounds
-Collision: AABB checks using DOM rects relative to game area
-Spawning: `placeRandomly()` avoids overlaps, 100 attempts max
-Enemy AI: Simple chase toward player each frame
-Power-ups: 10s immunity, enemy hit cooldown 500ms
-Audio: Direct `.play()` calls via `audioRefs`
-Performance: Direct DOM style updates in loop to avoid 60 re-renders/sec. Refs for timers/keys

2.Components

| File | Purpose |
| --- | --- |
| Audio | `AudioPlayer` registers `<audio>` to parent refs. `GameAudio` bundles SFX + looping music |
| Game Area | `GameArea` renders playfield. `GameElement` = reusable positioned div with sprite support. `ScoreMessage` = floating text |
| UI/HUD | `GameHUD` shows score, health bar with color states, power-up timer. `Navbar` has game controls + dark mode. `LoadingOverlay` for LOADING state |
| Modals | `StartGameModal`, `PauseGameModal`, `GameOverModal` — all Bootstrap modals that show/hide on `gameState`. Handle high score via localStorage |
| Layout | `GameLayout` wraps Navbar + Footer, conditionally renders HUD |
| Controls | `GameControlsPanel` adjusts power-up duration/delay. Hidden during play |

3.pages/_app.js`
Global Bootstrap CSS + dynamic import of Bootstrap JS for client-only

4.pages/index.js` 
Assembles everything: calls `useGameLogic()`, renders `GameAudio`, `GameLayout` with `GameArea`, HUD, modals

5.utils/constants.js`
Game config: speeds, damage, timers, sprite configs, audio URLs, `GameState` enum, environment gradients

 Key Design Choices

Strengths:
1.Separation of concerns: Hook = logic, Components = UI
2. Performance: Direct DOM writes in game loop, React only updates HUD/modals
3. Extensible: New entities just need pos state + ref + add to spawn/collision
4. Config-driven: All balance values in `constants.js`
5. Persistent: Dark mode + high score in localStorage

Tech Patterns:
-`%`positioning for all entities — enables responsive playfield
-Heavy ref usage for DOM/audio to bypass React render cycle
-`useCallback` everywhere for stable function refs
-Bootstrap JS imported dynamically to avoid SSR issues

