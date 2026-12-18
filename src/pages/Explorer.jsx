import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMusic } from "../context/useMusic";
import MusicCard from "../components/explorer/MusicGrid";

const Explorer = () => {
  const { tracks, search, setSearch, loading } = useMusic();
  const [searchOpen, setSearchOpen] = useState(Boolean(search));
  const navigate = useNavigate();
  const searchInput = useRef(null);
  const focusSearch = useCallback((input) => {
    searchInput.current = input;
    if (input && !input.value) input.focus({ preventScroll: true });
  }, []);
  const hasResults = loading || tracks.length > 0;

  return (
    <main className="relative min-h-screen w-full bg-black">
      <div aria-hidden="true" className="fixed inset-0 bg-[linear-gradient(rgb(0_0_0/70%),rgb(0_0_0/70%)),url('/lavender-music-player-collage.png')] bg-cover bg-center" />
      <div className={`relative z-10 mx-auto max-w-6xl px-6 ${hasResults ? "pb-16" : ""}`}>
        <header className={`relative grid place-items-center ${hasResults ? "min-h-[40svh] pt-32 pb-8 sm:pt-40" : "min-h-svh py-28"}`}>
          <img src="/logo.png" alt="Youbloom Explorer" className="absolute top-8 w-40 sm:top-12 sm:w-52" />

          {searchOpen ? (
            <div className="screen-reveal relative w-full max-w-xl">
              <input
                ref={focusSearch}
                type="search"
                aria-label="Pesquisar música"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search music..."
                className="h-14 w-full rounded-full border border-white/20 bg-white/15 pl-6 pr-16 text-base text-white outline-none backdrop-blur-md placeholder:text-white/70 focus:ring-2 focus:ring-violet-300 [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch("");
                    searchInput.current.focus({ preventScroll: true });
                  }}
                  className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group flex cursor-pointer flex-col items-center gap-5 rounded-2xl px-4 py-2 text-center text-xl font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 sm:text-2xl"
            >
              <span className="grid size-20 place-items-center rounded-full bg-violet-300 text-[#15131c] transition-colors group-hover:bg-violet-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-9 fill-current">
                  <path d="M8 4v16l12-8z" />
                </svg>
              </span>
              What’s your soundtrack today?
            </button>
          )}
        </header>
        <MusicCard
          onSelect={(id) => navigate(`/details/${id}`, { state: { fromExplorer: true } })}
          tracks={tracks}
          loading={loading}
        />
      </div>
    </main>
  );
};

export default Explorer;
