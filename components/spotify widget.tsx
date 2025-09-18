"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  X,
  Music,
  Headphones,
} from "lucide-react";

const SpotifyWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState({
    title: "The WUNMix",
    artist: "WUNM ",
    duration: "3:42",
    currentTime: "0:00",
    src: "/music/sample.mp3", // replace with real file/stream
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const widgetRef = useRef<HTMLDivElement | null>(null);

  const workoutPlaylists = [
    {
      name: "WUNMix",
      description: "High intensity training tracks",
      tracks: 25,
      duration: "1h 32m",
      src: "/music/beastmode.mp3",
    },
    {
      name: "WUNBurnit",
      description: "Fast-paced cardio motivation",
      tracks: 30,
      duration: "2h 10m",
      src: "/music/cardioburn.mp3",
    },
    {
      name: "PowerMoves",
      description: "Power lifting anthems",
      tracks: 20,
      duration: "1h 45m",
      src: "/music/strength.mp3",
    },
    {
      name: "Slow Moves",
      description: "Recovery and stretching vibes",
      tracks: 15,
      duration: "58m",
      src: "/music/cooldown.mp3",
    },
  ];

  // 🎵 Toggle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // ⏩ Next Track
  const nextTrack = () => {
    const currentIndex = workoutPlaylists.findIndex(
      (p) => p.name === currentTrack.title
    );
    const next =
      workoutPlaylists[(currentIndex + 1) % workoutPlaylists.length];
    loadTrack(next);
  };

  // ⏪ Previous Track
  const prevTrack = () => {
    const currentIndex = workoutPlaylists.findIndex(
      (p) => p.name === currentTrack.title
    );
    const prev =
      workoutPlaylists[
        (currentIndex - 1 + workoutPlaylists.length) %
          workoutPlaylists.length
      ];
    loadTrack(prev);
  };

  // 📥 Load new track
  const loadTrack = (track: any) => {
    setCurrentTrack({
      title: track.name,
      artist: track.description,
      duration: track.duration,
      currentTime: "0:00",
      src: track.src,
    });
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.src = track.src;
      audioRef.current.play();
    }
  };

  // 🟢 Update progress bar as track plays
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const percent = (audio.currentTime / audio.duration) * 100;
      setProgress(percent || 0);
      setCurrentTrack((prev) => ({
        ...prev,
        currentTime: formatTime(audio.currentTime),
        duration: formatTime(audio.duration),
      }));
    };

    audio.addEventListener("timeupdate", updateProgress);
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${secs}`;
  };

  // 🖱️ Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-black hover:bg-black shadow-lg hover:shadow-xl transition-all duration-300"
          size="icon"
        >
          <Music className="h-6 w-6 text-white" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50" ref={widgetRef}>
      <Card className="w-80 bg-black text-white border-gray-900 shadow-2xl">
        <CardContent className="p-0">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-900">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <Headphones className="h-4 w-4" />
              </div>
              <span className="font-semibold">WUNWorkout Mode</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-gray-700 hover:text-white h-8 w-8"
              aria-label="Close widget"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Now Playing */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-black to-grey-700 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">
                  {currentTrack.title}
                </div>
                <div className="text-sm text-gray-800 truncate">
                  {currentTrack.artist}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2 text-xs text-gray-800 mb-3">
              <span>{currentTrack.currentTime}</span>
              <div className="flex-1 h-1 bg-gray-700 rounded-full">
                <div
                  className="h-full bg-black rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span>{currentTrack.duration}</span>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-white"
                aria-label="Previous Track"
                onClick={prevTrack}
              >
                <SkipBack className="h-4 w-4" />
              </Button>
              <Button
                onClick={togglePlay}
                className="h-10 w-10 rounded-full bg-black hover:bg-black"
                size="icon"
                aria-label="Play/Pause"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-white"
                aria-label="Next Track"
                onClick={nextTrack}
              >
                <SkipForward className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-white"
                aria-label="Volume"
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Playlists */}
          <div className="p-4">
            <h3 className="font-semibold mb-3">Workout Playlists</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {workoutPlaylists.map((playlist, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    currentTrack.title === playlist.name
                      ? "bg-gray-800"
                      : "hover:bg-gray-800"
                  }`}
                  onClick={() => loadTrack(playlist)}
                >
                  <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center">
                    <Music className="h-4 w-4 text-black" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">
                      {playlist.name}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {playlist.tracks} tracks • {playlist.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={currentTrack.src} />
    </div>
  );
};

export default SpotifyWidget;
