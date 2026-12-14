import { useQuery, useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ListVideo, Plus, ArrowRight, Loader2 } from "lucide-react";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { usePlayListStore } from "../store/playListStore.js";
import { toast } from "../store/toastStore.js";
import { Page, ErrorState, EmptyState } from "../UI_State/Ui_State.jsx";

const covers = [
  "from-indigo-500 to-violet-600",
  "from-fuchsia-500 to-rose-500",
  "from-sky-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
];

export default function ShowNameOf_existingPlaylist_and_createPlayList() {
  const navigate = useNavigate();
  const videoData = usePlayListStore((state) => state.videoData);
  console.log(videoData);

  const getallplaylist =
    // "http://localhost:8000/api/v1/playlist/PlayList/getAllPlayList";
    "https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/getAllPlayList";
  const {
    data: playListData,
    isPending: playListPending,
    isError: playListIsError,
    error: playListError,
  } = useQuery({
    queryKey: ["allPlayLists"],
    queryFn: () => fetchWithAuth(getallplaylist),
  });

  const options = {
    method: "PATCH",
  };
  const addToPlayListMutation = useMutation({
    mutationFn: (playListId) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/playlist/PlayList/addToPlayList/${playListId}/${videoData._id}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/addToPlayList/${playListId}/${videoData._id}`,
        options,
      ),
    onSuccess: (data, playListId) => {
      console.log("successfully added vidoe to playList");
      const name = playListData?.data?.playList?.find(
        (p) => p._id === playListId,
      )?.name;
      toast.success(
        name ? `Video added to ${name}` : "Video added to playlist",
      );
    },
    onError: () => {
      console.log("something went wrong");
      toast.error("Couldn't add the video to the playlist");
    },
  });

  if (playListPending) {
    return (
      <Page>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="shimmer h-52 rounded-3xl" />
          ))}
        </div>
      </Page>
    );
  }

  if (playListIsError) {
    return (
      <Page>
        <ErrorState error={playListError} />
      </Page>
    );
  }
  const playList = playListData?.data?.playList;
  console.log("playListData", playList);

  return (
    <Page>
      <PageTitle
        title="Add to playlist"
        subtitle="Choose where you want to save this video"
      />

      {/* Video being added */}
      {videoData && (
        <div className="animate-rise mb-7 flex items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-sm sm:p-4">
          <div className="aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-zinc-200 sm:w-40">
            {videoData.thumbnail && (
              <img
                src={videoData.thumbnail}
                alt={videoData.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
              Adding video
            </p>
            <h2 className="mt-1 line-clamp-2 text-sm font-bold text-zinc-900 sm:text-base">
              {videoData.title}
            </h2>
          </div>
        </div>
      )}

      {playList && playList.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {playList.map((data, index) => {
            const adding =
              addToPlayListMutation.isPending &&
              addToPlayListMutation.variables === data._id;

            return (
              <div
                key={data._id || index}
                onClick={() => {
                  if (addToPlayListMutation.isPending) return;
                  addToPlayListMutation.mutate(data._id);
                }}
                className="group animate-rise flex min-h-[210px] cursor-pointer flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm transition-shadow duration-300 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div>
                  <span
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:scale-105 ${
                      covers[index % covers.length]
                    }`}
                  >
                    <ListVideo size={26} />
                  </span>

                  <h2 className="line-clamp-2 text-lg font-bold leading-snug text-zinc-900">
                    {data.name}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-500">
                    {data.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="text-sm font-medium text-zinc-400">
                    Playlist
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-indigo-600">
                    {adding ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Adding...
                      </>
                    ) : (
                      <>
                        Add here
                        <ArrowRight
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={ListVideo}
          title="No playlists yet"
          text="You haven't created any playlists yet."
        >
          <button
            onClick={() => navigate("/playlists")}
            className="mt-6 flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:scale-95"
          >
            <Plus size={18} strokeWidth={2.5} />
            Create a playlist
          </button>
        </EmptyState>
      )}
    </Page>
  );
}
