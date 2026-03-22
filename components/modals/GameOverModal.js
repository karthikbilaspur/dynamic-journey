// components/modals/GameOverModal.js
import React, { useRef, useEffect } from 'react';
import { GameState } from '../../utils/constants';

const GameOverModal = ({ gameState, score, restartGame }) => {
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
        if (gameState === GameState.GAME_OVER) {
            modalInstanceRef.current?.show();
        } else {
            modalInstanceRef.current?.hide();
        }
    }, [gameState]);

    return (
        <div ref={modalRef} className="modal fade" id="gameOverModal" tabIndex="-1" aria-labelledby="gameOverModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header bg-danger text-white">
                        <h5 className="modal-title" id="gameOverModalLabel">Game Over!</h5>
                    </div>
                    <div className="modal-body text-center">
                        <p className="lead">Your adventure has ended.</p>
                        <p>Final Score: <strong id="final-score">{score}</strong></p>
                        <p>Highest Score: <strong id="high-score-game-over">{highScore}</strong></p>
                    </div>
                    <div className="modal-footer justify-content-center">
                        <button type="button" className="btn btn-primary" onClick={restartGame}>Restart Adventure</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameOverModal;