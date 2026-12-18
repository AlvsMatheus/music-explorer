import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import PreviewPlayer from "../components/explorer/PreviewPlayer";
import Explorer from "./Explorer";

const TrackDetails = ({ id, fromExplorer }) => {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const fetchTrack = async () => {
      try {
        const res = await fetch(`https://itunes.apple.com/lookup?id=${id}`, { signal: controller.signal });
        if (!res.ok) throw new Error("Track lookup failed");

        const data = await res.json();
        if (controller.signal.aborted) return;

        if (!data.results.length) {
          setError("Track not found");
          return;
        }

        const item = data.results[0];

        setTrack({
          title: item.trackName,
          artist: item.artistName,
          album: item.collectionName,
          genre: item.primaryGenreName,
          releaseDate: item.releaseDate,
          duration: item.trackTimeMillis,
          cover: item.artworkUrl100.replace("100x100", "600x600"),
          preview: item.previewUrl,
        });
      } catch {
        if (!controller.signal.aborted) setError("Failed to load track");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchTrack();
    return () => controller.abort();
  }, [id]);

  useLayoutEffect(() => {
    if (!loading) window.scrollTo(0, 0);
  }, [loading]);

  useEffect(() => {
    if (!loading) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [loading]);

  if (loading) {
    return (
      <>
        {fromExplorer && <div inert><Explorer /></div>}
        <div role="status" className="track-loading fixed inset-0 z-50 grid place-content-center justify-items-center gap-4 bg-[#110e17]/70 text-sm font-medium text-white backdrop-blur-xl">
          <span aria-hidden="true" className="size-10 rounded-full border-2 border-violet-200/30 border-t-violet-200 motion-safe:animate-spin" />
          Loading...
        </div>
      </>
    );
  }

  if (error) {
    return (
      <main className="screen-reveal grid min-h-screen place-content-center justify-items-center gap-4 bg-[#110e17] p-6 text-center">
        <p role="alert" className="text-red-400">{error}</p>
        <Link to="/explorer" className="text-violet-200 underline">Back to Explorer</Link>
      </main>
    );
  }

  const minutes = Math.floor(track.duration / 60000);
  const seconds = Math.floor((track.duration % 60000) / 1000);

  return (
    <main className="track-details relative isolate min-h-screen overflow-hidden bg-[#110e17] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-20 h-[75vh] scale-110 bg-cover bg-center opacity-40 blur-3xl"
        style={{ backgroundImage: `url(${track.cover})` }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[#110e17]/30 to-[#110e17] to-85%" />

      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 md:py-12">
        <Link
          to="/explorer"
          className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-black/25 px-4 text-sm font-medium text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 md:mb-10"
        >
          <span aria-hidden="true">←</span>
          Back to Explorer
        </Link>

        <article className="grid w-full min-w-0 items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16">
          <img
            src={track.cover}
            alt={track.title}
            width={600}
            height={600}
            className="screen-reveal mx-auto aspect-square w-full max-w-80 rounded-3xl object-cover shadow-2xl ring-1 ring-white/10 md:max-w-none"
          />

          <div className="min-w-0 text-center wrap-anywhere md:text-left">
            <div className="screen-reveal [--reveal-delay:90ms]">
              <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-6xl">{track.title}</h1>
              <p className="mt-2 text-lg font-medium text-white/70 sm:text-xl">{track.artist}</p>
            </div>

            <dl className="screen-reveal mx-auto my-6 w-full max-w-md divide-y divide-white/10 border-y border-white/10 text-sm [--reveal-delay:160ms] md:mx-0 md:my-8">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-2.5 text-left">
                <dt className="text-white/65">Album</dt>
                <dd className="text-right font-medium">{track.album}</dd>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-2.5 text-left">
                <dt className="text-white/65">Genre</dt>
                <dd className="text-right font-medium">{track.genre}</dd>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-2.5 text-left">
                <dt className="text-white/65">Duration</dt>
                <dd className="text-right font-medium tabular-nums">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </dd>
              </div>
            </dl>

            {track.preview && (
              <div className="screen-reveal [--reveal-delay:230ms]">
                <PreviewPlayer src={track.preview} />
              </div>
            )}
          </div>
        </article>
      </div>
    </main>
  );
};

export default function Details() {
  const { id } = useParams();
  const { state } = useLocation();
  return <TrackDetails key={id} id={id} fromExplorer={state?.fromExplorer} />;
}
