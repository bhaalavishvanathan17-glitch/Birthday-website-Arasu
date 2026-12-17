import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, VolumeX } from 'lucide-react';

export default function MusicControl({ musicPath, musicTitle }) {
  const audioRef = useRef(null);
  const btnRef = useRef(null);
  const noteTimerRef = useRef(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMissing, setIsMissing] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const showTemporaryNote = useCallback((text, duration = 2800) => {
    if (noteTimerRef.current) {
      window.clearTimeout(noteTimerRef.current);
    }
    setStatusNote(text);
    noteTimerRef.current = window.setTimeout(() => {
      setStatusNote('');
      noteTimerRef.current = null;
    }, duration);
  }, []);

  useEffect(() => {
    userPausedRef.current = false;
    setIsMissing(false);

    const audio = new Audio(musicPath);
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    let interactionListenersActive = false;

    const removeInteractionListeners = () => {
      if (!interactionListenersActive) return;
      interactionListenersActive = false;
      document.removeEventListener('pointerdown', handleFirstInteraction, true);
      document.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const handleFirstInteraction = async (event) => {
      // Let the music button's own onClick handle clicks directly on the button
      if (btnRef.current && btnRef.current.contains(event.target)) {
        removeInteractionListeners();
        return;
      }
      if (userPausedRef.current || !audioRef.current) {
        removeInteractionListeners();
        return;
      }

      try {
        await audioRef.current.play();
        removeInteractionListeners();
        showTemporaryNote(`Playing: ${musicTitle}`);
      } catch {
        // Keep listener if browser still requires a valid gesture
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      removeInteractionListeners();
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      if (!userPausedRef.current && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    };

    const handleError = () => {
      setIsMissing(true);
      setIsPlaying(false);
      removeInteractionListeners();
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    // Attempt automatic playback on page open
    const attemptAutoplay = async () => {
      try {
        await audio.play();
      } catch {
        // Browser blocked unmuted autoplay before gesture: start automatically on first interaction
        interactionListenersActive = true;
        document.addEventListener('pointerdown', handleFirstInteraction, true);
        document.addEventListener('keydown', handleFirstInteraction, true);
        showTemporaryNote('Tap anywhere to play music', 4000);
      }
    };

    attemptAutoplay();

    return () => {
      removeInteractionListeners();
      if (noteTimerRef.current) {
        window.clearTimeout(noteTimerRef.current);
      }
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [musicPath, musicTitle, showTemporaryNote]);

  const toggleMusic = async () => {
    if (isMissing || !audioRef.current) {
      showTemporaryNote('Audio file not found');
      return;
    }

    if (isPlaying) {
      userPausedRef.current = true;
      audioRef.current.pause();
      showTemporaryNote('Music paused');
      return;
    }

    userPausedRef.current = false;
    try {
      await audioRef.current.play();
      showTemporaryNote(`Playing: ${musicTitle}`);
    } catch {
      showTemporaryNote('Click again to play music');
    }
  };

  const ariaLabel = isMissing
    ? 'Background music unavailable'
    : isPlaying
      ? 'Pause birthday music'
      : 'Play birthday music';

  return (
    <div className="music-control-wrap">
      <button
        ref={btnRef}
        type="button"
        className={`music-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={toggleMusic}
        disabled={isMissing}
        aria-label={ariaLabel}
        title={ariaLabel}
      >
        {isMissing ? (
          <VolumeX size={20} strokeWidth={2} />
        ) : isPlaying ? (
          <Pause size={20} strokeWidth={2.2} />
        ) : (
          <Music size={20} strokeWidth={2.2} />
        )}
      </button>
      {statusNote && <span className="music-tooltip">{statusNote}</span>}
    </div>
  );
}
