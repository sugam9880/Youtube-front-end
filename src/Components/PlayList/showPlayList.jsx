import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MoreVertical,
  Pencil,
  Trash2,
  ListVideo,
  Play,
} from "lucide-react";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { useVideoStore } from "../store/videoData_persis.js";
import { toast } from "../store/toastStore.js";
import {
  formatDuration,
  formatViews,
} from "../FormatDuration.js/formatDuration.js";
import { Page, ErrorState, EmptyState } from "../UI_State/Ui_State.jsx";

export default function ShowPlayList() {
  const navigate = useNavigate();
  const { playListId } = useParams();
  const [showOptions, setShowOptions] = useState("");
  const queryClient = useQueryClient();
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);

  const removeMutation = useMutation({
    mutationFn: ({ videoId }) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/playlist/PlayList/removeFromPlayList/${videoId}/${playListId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/removeFromPlayList/${videoId}/${playListId}`,
        {
          method: "PATCH",
        },
      ),
    onSuccess: (data) => {
      console.log("video removed successfully", data);
      queryClient.invalidateQueries({
        queryKey: ["playListVideos", playListId],
      });
      toast.success("Video removed from playlist");
    },
    onError: () => {
      toast.error("Couldn't remove the video");
    },
  });

  // const getvideos = `http://localhost:8000/api/v1/playlist/PlayList/getPlayListvideos/${playListId}`;
  const getvideos = `https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/getPlayListvideos/${playListId}`;

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["playListVideos", playListId],
    queryFn: () => fetchWithAuth(getvideos),
  });

  if (isPending) {
    return (
      <Page>
        <div className="space-y-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="shimmer aspect-video w-40 shrink-0 rounded-2xl sm:w-60 md:w-72" />
              <div className="flex-1 space-y-3 pt-2">
                <div className="shimmer h-4 w-3/4 rounded-full" />
                <div className="shimmer h-3 w-1/3 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </Page>
    );
  }
  if (isError) {
    return (
      <Page>
        <ErrorState error={error} />
      </Page>
    );
  }
  console.log("playListVideoData", data);
  const playListVideos = data?.data?.videos?.[0]?.playListVideos;
  console.log("showPlayList", playListVideos);

  return (
    <Page className="max-w-6xl">
      {/* Header */}
      <div className="mb-7 flex items-center gap-3">
        <button
          onClick={() => navigate("/playlists")}
          aria-label="Back to playlists"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-600 shadow-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50 hover:text-indigo-600"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
            Playlist
          </h1>
          <p className="text-sm text-zinc-500">
            {playListVideos?.length || 0} videos
          </p>
        </div>
      </div>

      {playListVideos && playListVideos.length > 0 ? (
        <div className="flex flex-col gap-3">
          {playListVideos.map((data, index) => (
            <div
              key={data._id || index}
              onClick={() => {
                setVideoDATA(data);
                navigate("/videoPlaying/watch");
              }}
              className={`group animate-rise relative flex w-full cursor-pointer gap-3 rounded-2xl p-2 transition duration-200 hover:bg-white hover:shadow-md hover:shadow-indigo-500/5 sm:gap-4 ${
                showOptions === data._id ? "z-20 bg-white shadow-md" : ""
              }`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video w-40 shrink-0 overflow-hidden rounded-xl bg-zinc-200 ring-1 ring-black/5 sm:w-60 md:w-72">
                <img
                  src={data.thumbnail}
                  alt={data.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 m-auto flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-white/90 text-indigo-600 opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Play size={18} className="ml-0.5 fill-current" />
                </span>
                <span className="absolute bottom-2 right-2 rounded-lg bg-black/70 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur">
                  {formatDuration(data.duration)}
                </span>
              </div>

              {/* Info */}
              <div className="flex min-w-0 flex-1 items-start justify-between gap-2 pt-0.5">
                <div className="min-w-0">
                  <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 transition group-hover:text-indigo-700 sm:text-lg">
                    {data.title}
                  </h2>

                  <div className="mt-2 flex items-center gap-2 sm:mt-4">
                    <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500">
                      {data.owner?.avatar && (
                        <img
                          src={data.owner.avatar}
                          alt={data.owner.userName}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <p className="truncate text-xs font-medium text-zinc-600 sm:text-sm">
                      {data.owner?.userName}
                    </p>
                  </div>

                  <p className="mt-1.5 text-xs text-zinc-500 sm:text-sm">
                    {formatViews(data.views)} views
                  </p>
                </div>

                {/* Three dots */}
                <div className="relative shrink-0">
                  <button
                    type="button"
                    aria-label="Video options"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowOptions((prev) =>
                        prev === data._id ? "" : data._id,
                      );
                    }}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 lg:opacity-0 lg:group-hover:opacity-100 ${
                      showOptions === data._id
                        ? "bg-zinc-100 lg:opacity-100"
                        : ""
                    }`}
                  >
                    <MoreVertical size={18} />
                  </button>

                  {showOptions === data._id && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowOptions("");
                        }}
                      />
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="animate-pop absolute right-0 top-10 z-30 w-52 rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-900/10"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowOptions("");
                            console.log("Edit video:", data._id);
                          }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
                        >
                          <Pencil size={16} className="text-zinc-400" />
                          Edit video
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowOptions("");
                            removeMutation.mutate({
                              videoId: data._id,
                            });
                          }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                        >
                          <Trash2 size={16} className="text-rose-400" />
                          Remove from playlist
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ListVideo}
          title="No videos in this playlist"
          text="Use “Add to playlist” on any video to save it here."
        />
      )}
    </Page>
  );
}
