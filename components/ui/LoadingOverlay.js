// components/ui/LoadingOverlay.js
import React from 'react';
import { GameState } from '../../utils/constants';

const LoadingOverlay = ({ gameState }) => {
    return (
        <div id="dynamic-loader-overlay" className={`loading-overlay d-flex justify-content-center align-items-center flex-column ${gameState === GameState.LOADING? 'active' : ''}`}>
            <div className="loader-component" id="loader-1"></div>
            <p className="mt-3 text-white fs-4">Loading next area...</p>
        </div>
    );
};

export default LoadingOverlay;