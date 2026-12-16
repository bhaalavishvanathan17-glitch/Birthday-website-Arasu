import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, VolumeX } from 'lucide-react';

export default function MusicControl({ musicPath, musicTitle }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMissing, setIsMissing] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    const audio = new Audio();
    audio.src = musicPath;
    audio.loop = true;
    audio.preload = 'metadata';

    const handleError = () => {
      setIsMissing(true);
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;
    };
  }, [musicPath]);

  const showTemporaryNote = (text) => {
    setStatusNote(text);
    window.setTimeout(() => {
      setStatusNote('');
    }, 2800);
  };

  const toggleMusic = async () => {
    if (isMissing || !audioRef.current) {
      showTemporaryNote('Add an audio file to public/assets/ to enable music');
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      showTemporaryNote('Music paused');
      return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
      showTemporaryNote(`Playing: ${musicTitle}`);
    } catch {
      setIsMissing(true);
      setIsPlaying(false);
      showTemporaryNote('Audio could not be played');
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
