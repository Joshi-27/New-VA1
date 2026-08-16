'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import styles from './VideoReel.module.css';
import { trackEvent } from '@/lib/analytics';

interface VideoReelProps {
  src?: string;
  poster: string;
  title?: string;
  aspectRatio?: '16/9' | '9/16' | '4/5';
  autoPlay?: boolean;
  className?: string;
}

export function VideoReel({
  src = 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-video-editor-working-on-a-computer-43407-large.mp4',
  poster,
  title = 'Vanguard Creative Reel',
  aspectRatio = '16/9',
  autoPlay = true,
  className = ''
}: VideoReelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver for smart auto-play / pause
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().then(() => {
              setIsPlaying(true);
              setIsVideoLoaded(true);
            }).catch(() => {
              // Autoplay policy prevented playback
              setIsPlaying(false);
            });
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.4 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [autoPlay]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().then(() => {
        setIsPlaying(true);
        setIsVideoLoaded(true);
        trackEvent('video_play', { title });
      });
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const aspectClass = 
    aspectRatio === '9/16' ? styles.aspect916 :
    aspectRatio === '4/5' ? styles.aspect45 : styles.aspect169;

  return (
    <div 
      ref={containerRef} 
      className={`${styles.wrapper} ${aspectClass} ${className}`}
      data-cursor="button"
    >
      <div className={styles.ambientGlow} />

      {/* Poster Image */}
      <div className={`${styles.posterImage} ${isVideoLoaded && isPlaying ? styles.posterHidden : ''}`}>
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          priority={false}
        />
      </div>

      <video
        ref={videoRef}
        className={styles.videoElement}
        src={src}
        poster={poster}
        playsInline
        muted={isMuted}
        loop
        preload="metadata"
        onLoadedData={() => setIsVideoLoaded(true)}
      />

      <div className={styles.controlsOverlay}>
        <div className={styles.titleBadge}>{title}</div>
        <div className={styles.controlButtons}>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
