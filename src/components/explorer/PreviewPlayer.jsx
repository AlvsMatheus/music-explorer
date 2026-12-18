import { useRef, useState } from "react";

function formatTime(time) {
  const seconds = Math.floor(time);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function PreviewPlayer({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [error, setError] = useState("");
  const progress = duration ? Math.min(position / duration * 100, 100) : 0;

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }

    setError("");
    try {
      await audio.play();
    } catch (playbackError) {
      if (playbackError.name !== "AbortError") {
        setError("Could not play this preview.");
      }
    }
  }

  function seek(event) {
    const time = Number(event.currentTarget.value);
    audioRef.current.currentTime = time;
    setPosition(time);
  }

  return (
    <section aria-label="Track preview" className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#15131c]/95 px-4 py-4 text-left shadow-xl sm:px-5 md:mx-0">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onDurationChange={({ currentTarget }) => {
          setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
        }}
        onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
        onError={() => {
          setPlaying(false);
          setError("Could not load this preview.");
        }}
      />
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <p className="text-sm font-medium whitespace-nowrap text-zinc-300">Preview</p>
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause preview" : "Play preview"}
          className="grid size-12 cursor-pointer place-items-center justify-self-center rounded-full bg-violet-300 text-[#15131c] transition hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
            <path d={playing ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M8 4v16l12-8z"} />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          aria-label="Mute preview"
          aria-pressed={muted}
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-full text-zinc-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5">
            <path d="M11 5 6 9H3v6h3l5 4z" />
            <path d={muted ? "m15 9 6 6m0-6-6 6" : "M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"} />
          </svg>
        </button>
      </div>
      <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 text-xs text-zinc-300 tabular-nums">
        <span>{formatTime(position)}</span>
        <input
          aria-label="Playback position"
          aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
          type="range"
          min="0"
          max={duration}
          step="any"
          value={Math.min(position, duration)}
          disabled={!duration}
          onChange={seek}
          style={{ "--preview-progress": `${progress}%` }}
          className="preview-progress"
        />
        <span>{formatTime(duration)}</span>
      </div>
      {error && <p role="status" className="mt-2 text-center text-sm text-rose-300">{error}</p>}
    </section>
  );
}
