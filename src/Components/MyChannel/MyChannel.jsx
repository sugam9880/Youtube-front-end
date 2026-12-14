import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  ListPlus,
  Clock,
  EyeOff,
  Trash2,
  Clapperboard,
  ListVideo,
} from "lucide-react";
import { userNameStore, usePlayListStore } from "../store/playListStore.js";
import { useVideoStore } from "../store/videoData_persis.js";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
// import VideoCard from "../ui/VideoCard";
import VideoCard from "../VideoCard/VideoCard.jsx";
import {
  Page,
  VideoGrid,
  VideoGridSkeleton,
  ErrorState,
  EmptyState,
} from "../UI_State/Ui_State.jsx";

export default function Mychannel() {
  const [activeTab, setActiveTab] = useState("videos");
  const [showMenu, setShowMenu] = useState(null);
  const userName = userNameStore((state) => state.userName);
  const queryClient = useQueryClient();
  const setUserName = userNameStore((state) => state.setUserName);
  const setVideoData = usePlayListStore((state) => state.setVideoData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);
  const navigate = useNavigate();
  const username = userName;
  const deleteVideo = useMutation({
    mutationFn: ({ videoId }) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/video/deletevideo/${videoId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/video/deletevideo/${videoId}`,
        {
          method: "DELETE",
        },
      ),
    onSuccess: (data) => {
      console.log("successfully deleted the video", data);
      queryClient.invalidateQueries({ queryKey: ["channel", userName] });
    },
  });
  const channelFetch = userName
    ? // ? `http://localhost:8000/api/v1/users/channel/${username}`
      `https://you-tube-backend-ufwy.onrender.com/api/v1/users/channel/${username}`
    : import.meta.env.VITE_FETCH_USER_URL; //// . env variables
  const {
    data: channelData,
    isPending: channelIsPending,
    isError: channelIsError,
    error: channelError,
  } = useQuery({
    queryKey: ["channel", userName],
    queryFn: () => fetchWithAuth(channelFetch),
  });

  if (channelIsPending) {
    return (
      <Page>
        <VideoGridSkeleton />
      </Page>
    );
  }
  if (channelIsError) {
    return (
      <Page>
        <ErrorState error={channelError} />
      </Page>
    );
  }
  console.log("channelData", channelData);

  const channelVideos = channelData?.data?.channel[0].Videos;
  console.log("channelVideos", channelVideos);

  const channelOperator = channelData?.data?.channel[0];
  console.log("userInfo comes here!", channelOperator);

  const showPlayLists = (data) => {
    navigate("/PlayListName");
    setVideoData(data);
  };

  const tabs = [
    { key: "videos", label: "Videos", icon: Clapperboard },
    { key: "playlists", label: "Playlists", icon: ListVideo },
  ];

  return (
    <div className="pb-10">
      {/* COVER */}
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative h-36 w-full overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/10 sm:h-48 md:h-60 lg:h-72">
          {channelOperator?.coverImage && (
            <img
              src={channelOperator.coverImage}
              alt="Channel Cover"
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </div>

      {/* PROFILE */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center gap-4 px-4 sm:px-6 md:flex-row md:items-end md:gap-7 lg:px-8">
        <div className="-mt-14 h-28 w-28 shrink-0 overflow-hidden rounded-full bg-zinc-200 shadow-xl ring-4 ring-white sm:-mt-16 sm:h-36 sm:w-36 md:-mt-20 md:h-40 md:w-40">
          {channelOperator?.avatar ? (
            <img
              src={channelOperator.avatar}
              alt={channelOperator.userName}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-400 to-violet-500 text-4xl font-bold text-white">
              {channelOperator?.fullName?.charAt(0)?.toUpperCase()}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 pb-1 text-center md:text-left">
          <h1 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl">
            {channelOperator?.fullName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <span className="text-sm font-medium text-zinc-500 sm:text-base">
              @{channelOperator?.userName}
            </span>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {channelVideos?.length || 0} videos
            </span>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="sticky top-16 z-30 mt-6 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl">
        <div className="no-scrollbar mx-auto flex w-full max-w-[1400px] items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`relative flex cursor-pointer items-center gap-2 whitespace-nowrap px-5 py-4 text-sm font-semibold transition sm:text-base ${
                activeTab === key
                  ? "text-indigo-700"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              <Icon size={18} />
              {label}
              {activeTab === key && (
                <span className="absolute bottom-0 left-3 right-3 h-[3px] rounded-t-full bg-gradient-to-r from-indigo-600 to-violet-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* VIDEOS */}
      {activeTab === "videos" && (
        <Page>
          {channelVideos && channelVideos.length > 0 ? (
            <VideoGrid>
              {channelVideos.map((data, index) => (
                <VideoCard
                  key={data._id || index}
                  data={data}
                  avatar={channelOperator?.avatar}
                  ownerName={channelOperator?.fullName}
                  onOpen={() => {
                    setVideoDATA(data);
                    navigate("/videoPlaying/watch");
                  }}
                  menuOpen={showMenu === data._id}
                  onToggleMenu={() =>
                    setShowMenu((prev) => (prev === data._id ? null : data._id))
                  }
                  onCloseMenu={() => setShowMenu(null)}
                  menuItems={[
                    {
                      label: "Add to playlist",
                      icon: ListPlus,
                      onClick: () => showPlayLists(data),
                    },
                    {
                      label: "Save to Watch Later",
                      icon: Clock,
                      onClick: () =>
                        console.log("Save to Watch Later", data._id),
                    },
                    {
                      label: "Not interested",
                      icon: EyeOff,
                      onClick: () => console.log("Not interested", data._id),
                    },
                    {
                      label: "Delete",
                      icon: Trash2,
                      danger: true,
                      onClick: () => deleteVideo.mutate({ videoId: data._id }),
                    },
                  ]}
                />
              ))}
            </VideoGrid>
          ) : (
            <EmptyState
              icon={Clapperboard}
              title="No videos yet"
              text="Videos uploaded to this channel will appear here."
            />
          )}
        </Page>
      )}

      {/* PLAYLISTS */}
      {activeTab === "playlists" && (
        <Page>
          <h2 className="mb-5 text-2xl font-extrabold tracking-tight">
            Playlists
          </h2>
          {/* Put your existing playlist code here */}
          <EmptyState
            icon={ListVideo}
            title="No playlists yet"
            text="Playlists will appear here."
          />
        </Page>
      )}
    </div>
  );
}
