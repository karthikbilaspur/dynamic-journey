// components/modals/StartGameModal.js
import React, { useRef, useEffect } from 'react';
import { GameState } from '../../utils/constants';

const StartGameModal = ({ gameState, startGame }) => {
    const modalRef = useRef(null);
    const modalInstanceRef = useRef(null);
    const highScore = localStorage.getItem('explorerQuestHighScore') || 0;

    useEffect(() => {
        if (modalRef.current) {
            modalInstanceRef.current = new bootstrap.Modal(modalRef.current, {
                backdrop: 'static',
                keyboard: false
            });
        }
    }, []);

    useEffect(() => {
        if (gameState === GameState.START_SCREEN) {
            modalInstanceRef.current?.show();
        } else {
            modalInstanceRef.current?.hide();
        }
    }, [gameState]);

    return (
        <div ref={modalRef} className="modal fade" id="startGameModal" tabIndex="-1" aria-labelledby="startGameModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header bg-success text-white">
                        <h5 className="modal-title" id="startGameModalLabel">Welcome, Explorer!</h5>
                    </div>
                    <div className="modal-body text-center">
                        <p className="lead">Embark on a quest to collect gems and power-ups!</p>
                        <p>Use <kbd>Arrow Keys</kbd> or <kbd>WASD</kbd> to move.</p>
                        <p>Collect <span className="text-warning">gems</span> for points.</p>
                        <p>Collect <span className="text-info">blue spheres</span> to gain power-ups.</p>
                        <p>Activate power-ups with <kbd>P</kbd> or the button in the menu.</p>
                        <p>Avoid <span className="text-danger">red rocks</span> and <span className="text-purple">slime enemies</span>, they reduce health!</p>
                        <p>Your highest score: <strong id="high-score-start-screen">{highScore}</strong></p>
                    </div>
                    <div className="modal-footer justify-content-center">
                        <button type="button" className="btn btn-success btn-lg" onClick={startGame}>Start Adventure</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StartGameModal;