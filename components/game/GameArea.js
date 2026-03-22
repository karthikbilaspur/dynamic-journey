// components/game/GameArea.js
import React from 'react';
import GameElement from './GameElement';
import ScoreMessage from '../ui/ScoreMessage';

const GameArea = React.forwardRef(({
    explorerRef, gemRef, rockRef, powerupCollectibleRef, enemyRef,
    explorerPos, gemPos, rockPos, powerupCollectiblePos, enemyPos,
    explorerClassName, powerupActive, message
}, ref) => {
    return (
        <div ref={ref} id="game-area-main" className="game-area position-relative overflow-hidden w-100 h-100">
            <GameElement ref={explorerRef} type="character" position={explorerPos} className={explorerClassName} spriteType="explorer" />
            <GameElement ref={gemRef} type="collectible" position={gemPos} id="gem" />
            <GameElement ref={rockRef} type="obstacle" position={rockPos} id="rock" />
            <GameElement ref={powerupCollectibleRef} type="collectible special" position={powerupCollectiblePos} id="powerup-collectible" />
            <GameElement ref={enemyRef} type="enemy" position={enemyPos} id="slime" spriteType="enemy" />

            <div className={`power-up-effect ${powerupActive? 'active' : ''}`}
                 style={{ left: `${explorerPos.x}%`, top: `${explorerPos.y}%` }}></div>

            {message && <ScoreMessage {...message} />}
        </div>
    );
});

GameArea.displayName = 'GameArea';
export default GameArea;