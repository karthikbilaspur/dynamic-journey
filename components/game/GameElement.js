// components/game/GameElement.js
import React from 'react';
import { explorerSpriteConfig, enemySpriteConfig } from '../../utils/constants';

const GameElement = React.forwardRef(({ type, position, className = '', spriteType = null,...props }, ref) => {
    const style = {
        left: `${position.x}%`,
        top: `${position.y}%`,
        position: 'absolute', // Ensure absolute positioning
        // Add width/height/background-image for sprites if spriteType is provided
       ...(spriteType === 'explorer' && {
            width: `${explorerSpriteConfig.frameWidth}px`,
            height: `${explorerSpriteConfig.frameHeight}px`,
            backgroundImage: `url(${explorerSpriteConfig.imageUrl})`,
        }),
       ...(spriteType === 'enemy' && {
            width: `${enemySpriteConfig.frameWidth}px`,
            height: `${enemySpriteConfig.frameHeight}px`,
            backgroundImage: `url(${enemySpriteConfig.imageUrl})`,
        }),
    };

    return (
        <div ref={ref} className={`${type} ${className}`} style={style} {...props}></div>
    );
});

GameElement.displayName = 'GameElement'; // For better debugging
export default GameElement;