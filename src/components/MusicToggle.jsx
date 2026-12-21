import { useState, useRef, useEffect } from "react";
import { ArrowLeft } from "lucide-react"; // Imported the arrow

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef(null);

  // Handle play/pause logic
  const togglePlay = () => {
    if (showPrompt) {
      setShowPrompt(false);
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop />

      {/* Wrapper to align button and prompt side-by-side */}
      <div className="fixed bottom-10 left-10 z-[1000] flex items-center gap-4">
        {/* The Toggle Button */}
        <button
          onClick={togglePlay}
          className={`flex shrink-0 items-center justify-center w-13 h-13 rounded-full transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 ${
            isPlaying 
              ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]" 
              : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
          }`}
          aria-label="Toggle background music"
          style={{
            boxShadow: `
              0 8px 24px rgba(0, 0, 0, 0.3),
              0 2px 8px rgba(0, 0, 0, 0.2)
            `,
          }}
        >
          {isPlaying ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          )}
        </button>

        {/* Prompting Tooltip */}
        {showPrompt && !isPlaying && (
          <div
            className="relative bg-[#0F0F1A]/80 border border-white/10 text-white pl-2.5 pr-3 py-2 rounded-full text-sm font-medium flex items-center gap-1.5 animate-pulse backdrop-blur-md"
            style={{
              boxShadow: `0 4px 20px rgba(0, 0, 0, 0.3)`,
            }}
          >
            {/* Lucide Arrow pointing left towards the button */}
            <ArrowLeft className="w-4 h-4 text-white/70" />

            <p className="relative z-10 font-euclid">Play music</p>

            <button
              onClick={() => setShowPrompt(false)}
              className="relative z-10 text-white/40 hover:text-white font-bold ml-1"
              aria-label="Dismiss message"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MusicToggle;