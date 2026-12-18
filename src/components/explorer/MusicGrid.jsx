import React from 'react'

const MusicGrid = ({tracks, loading, onSelect}) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
  {loading
    ? Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-4 animate-pulse"
        >
          <div className="w-full aspect-square bg-white/20 rounded-xl mb-4" />
          <div className="h-4 bg-white/20 rounded mb-2" />
          <div className="h-3 bg-white/20 rounded w-2/3" />
        </div>
      ))
    : tracks.map(track => (
        <button
          type="button"
          key={track.id}
          className="
            bg-white/10 backdrop-blur-md
            rounded-2xl p-4 text-left
            hover:scale-105 hover:bg-white/20
            transition duration-300
            cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-300
          "
          onClick={() => onSelect(track.id)}
        >
          <img
            src={track.cover}
            alt=""
            className="rounded-xl mb-4 w-full aspect-square object-cover"
          />

          <span className="block truncate font-semibold text-white">
            {track.title}
          </span>

          <span className="block text-sm text-white/60">
            {track.artist}
          </span>
        </button>
      ))}
</section>
  )
}

export default MusicGrid
