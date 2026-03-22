// components/modals/PauseGameModal.js
import React, { useRef, useEffect } from 'react';
import { GameState } from '../../utils/constants';

const PauseGameModal = ({ gameState, resumeGame }) => {
    const modalRef = useRef(null);
    const modalInstanceRef = useRef(null);

    useEffect(() => {
        if (modalRef.current) {
            modalInstanceRef.current = new bootstrap.Modal(modalRef.current, {
                backdrop: 'static',
                keyboard: false // Handled by global key listener
            });
            // Attach event listener for manual closing (e.g., from Navbar button)
            modalRef.current.addEventListener('hidden.bs.modal', () => {
                if (gameState === GameState.PAUSED) { // Only resume if it was actually paused
                    resumeGame();
                }
            });
        }
    }, [gameState, resumeGame]);

    useEffect(() => {
        if (gameState === GameState.PAUSED) {
            modalInstanceRef.current?.show();
        } else {
            modalInstanceRef.current?.hide();
        }
    }, [gameState]);

    return (
        <div ref={modalRef} className="modal fade" id="pauseGameModal" tabIndex="-1" aria-labelledby="pauseGameModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header bg-info text-white">
                        <h5 className="modal-title" id="pauseGameModalLabel">Game Paused</h5>
                    </div>
                    <div className="modal-body text-center">
                        <p className="lead">Press <kbd>Esc</kbd> or click Resume&apos; to continue.</p>
                    </div>
                    <div className="modal-footer justify-content-center">
                        <button type="button" className="btn btn-info" onClick={resumeGame}>Resume Game</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PauseGameModal;