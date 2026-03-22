// components/audio/AudioPlayer.js
import React, { useEffect, useRef } from 'react';
import { AUDIO_URLS } from '../../utils/constants';

// This component manages individual audio elements
const AudioPlayer = ({ type, src, loop = false, controls = false, audioRefs }) => {
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current && audioRefs) {
            // eslint-disable-next-line react-hooks/immutability
            audioRefs.current[type] = audioRef.current; // Expose ref to parent via audioRefs object
        }
    }, [type, audioRefs]);

    return (
        <audio ref={audioRef} src={src} loop={loop} controls={controls} preload="auto"></audio>
    );
};

// Main Audio Management Component for the entire game
export const GameAudio = ({ audioRefs }) => {
    return (
        <>
            <AudioPlayer type="collect" src={AUDIO_URLS.collect} audioRefs={audioRefs} />
            <AudioPlayer type="hit" src={AUDIO_URLS.hit} audioRefs={audioRefs} />
            <AudioPlayer type="powerup" src={AUDIO_URLS.powerup} audioRefs={audioRefs} />
            <AudioPlayer type="gameOver" src={AUDIO_URLS.gameOver} audioRefs={audioRefs} />
            <AudioPlayer type="backgroundMusic" src={AUDIO_URLS.backgroundMusic} loop audioRefs={audioRefs} />
        </>
    );
};