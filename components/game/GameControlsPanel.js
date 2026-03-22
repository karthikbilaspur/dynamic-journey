// components/game/GameControlsPanel.js
import React from 'react';

const GameControlsPanel = React.forwardRef(({ isPlaying }) => {
    const durationInputRef = useRef(null);
    const delayInputRef = useRef(null);
    const [durationValue, setDurationValue] = useState(1);
    const [delayValue, setDelayValue] = useState(0);

    useEffect(() => {
        if (durationInputRef.current) {
            setDurationValue(durationInputRef.current.value);
        }
        if (delayInputRef.current) {
            setDelayValue(delayInputRef.current.value);
        }
    }, []);

    return (
        <section className={`game-controls text-center p-4 rounded bg-white bg-opacity-75 shadow-lg my-3 ${isPlaying? 'd-none' : ''}`}>
            <h1 className="display-5 fw-bold mb-3">Explorer&apos;s Quest Controls</h1>
            <p className="lead">Adjust power-up effect timings.</p>
            <div className="animation-controls d-flex flex-column align-items-center mb-3">
                <label htmlFor="duration" className="form-label">Power-up Effect Duration: <span id="duration-value">{durationValue}s</span></label>
                <input
                    type="range"
                    className="form-range w-75"
                    id="duration"
                    min="0.1" max="5" step="0.1" defaultValue="1"
                    ref={durationInputRef}
                    onChange={(e) => setDurationValue(e.target.value)}
                />
                
                <label htmlFor="delay" className="form-label mt-2">Power-up Effect Delay: <span id="delay-value">{delayValue}s</span></label>
                <input
                    type="range"
                    className="form-range w-75"
                    id="delay"
                    min="0" max="5" step="0.1" defaultValue="0"
                    ref={delayInputRef}
                    onChange={(e) => setDelayValue(e.target.value)}
                />
            </div>
        </section>
    );
});

GameControlsPanel.displayName = 'GameControlsPanel';
export default GameControlsPanel;