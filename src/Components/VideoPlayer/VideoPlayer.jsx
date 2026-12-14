import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
  Maximize,
  ThumbsUp,
  ThumbsDown,
  MoreVertical,
} from "lucide-react";
// import { FETCH, getAllVideos } from "../Fetch/fetch";
import { FETCH, getAllVideos } from "../Fetch/fetch.js";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import Comment from "../Comment/Comment.jsx";
import { useVideoStore } from "../store/videoData_persis.js";
import { useUserStore } from "../store/userInfoStore.js";
import {
  formatDuration,
  formatViews,
} from "../FormatDuration.js/formatDuration.js";

function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [comment, setComment] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [descOpen, setDescOpen] = useState(false);

  const queryClient = useQueryClient();

  const video = useVideoStore((state) => state.videoData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);
  const currentUser = useUserStore((state) => state.userData);

  // Apply volume whenever it changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const { data: videoData } = useQuery({
    queryKey: ["AllVideos"],
    queryFn: getAllVideos,
  });

  const videosData = videoData?.data?.video;

  const { data } = useQuery({
    queryKey: ["likeStatus", video._id],
    queryFn: () =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/like/likeStatus/${video._id}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/like/likeStatus/${video._id}`,
      ),
  });
  console.log("like status data", data);

  const likeCount = data?.data?.[0].likeCount; // likeCount

  const likeStatus = data?.data?.[1];

  const { data: subscribeStatus } = useQuery({
    queryKey: ["subscribeStatus"],
    queryFn: () =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/subscription/subscribeStatus_/${video?.owner?._id}/and/count`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/subscription/subscribeStatus_/${video?.owner?._id}/and/count`,
        {
          method: "GET",
          credentials: "include",
        },
      ),
  });

  const subscriptionStatus = subscribeStatus?.data[0];
  const subscriptioncount = subscribeStatus?.data[1].countsubscription;
  console.log("subsscriptionStatus", subscriptionStatus);
  console.log("subscriptioncount", subscriptioncount);

  const handlelike = async () => {
    try {
      const response = await fetchWithAuth(
        // `http://localhost:8000/api/v1/like/liked/${video._id}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/like/liked/${video._id}`,
        {
          method: "POST",
        },
      );
      if (!response.success) {
        throw new Error("Something went wrong!");
      }
      return response;
    } catch (error) {
      throw new Error(error);
    }
  };

  const handleDislike = async () => {
    try {
      const response = await fetchWithAuth(
        // `http://localhost:8000/api/v1/like/disliked/${video._id}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/like/disliked/${video._id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.success) {
        throw new Error("Something went wrong!");
      }
      return response;
    } catch (error) {
      throw new Error(error);
    }
  };

  const likeMutation = useMutation({
    mutationFn: handlelike,
    onSuccess: (data) => {
      queryClient.setQueryData(["likeData"], data);
      queryClient.invalidateQueries({
        queryKey: ["likeStatus", video._id],
      });
    },
    onError: () => {
      return <p>Tanstack Error: server side Error...</p>;
    },
  });
  const disLikeMutation = useMutation({
    mutationFn: handleDislike,
    onSuccess: (data) => {
      queryClient.setQueryData(["disLikeData"], data);
      queryClient.invalidateQueries({ queryKey: ["likeStatus", video._id] });
    },
    onError: () => {
      return <p>Tanstack Error: server side Error...</p>;
    },
  });
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  };
  const subscribeMutation = useMutation({
    mutationFn: (channelId) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/subscription/userSubscribe/${channelId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/subscription/userSubscribe/${channelId}`,
        options,
      ),
    onMutate: () => {
      return <h2>Loading</h2>;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["subscribeStatus"],
      });
    },
  });
  const UnsubscribeMutation = useMutation({
    mutationFn: (channelId) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/subscription/userUnsubscribe/${channelId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/subscription/userUnsubscribe/${channelId}`,
        {
          method: "DELETE",
        },
      ),
    onMutate: () => {
      return <h2>Loading</h2>;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["subscribeStatus"],
      });
      console.log("subscriptionData", data);
    },
  });

  const {
    data: commentData,
    isPending: commentDataPending,
    isError: isCommentError,
    error: commentError,
  } = useQuery({
    queryKey: ["commentData", video._id],
    queryFn: () =>
      FETCH(
        // `http://localhost:8000/api/v1/comment/Allcomment/comment/${video._id}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/comment/Allcomment/comment/${video._id}`,
      ),
  });
  if (commentDataPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      </div>
    );
  }

  if (isCommentError) {
    return (
      <p className="p-6 text-rose-600">
        Error: {commentError?.message || String(commentError)}
      </p>
    );
  }

  const comments = commentData?.data?.comment; // array of comments, commenter info: data.commenter.avatar / fullName

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleVolumeChange = (e) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const handleProgressChange = (e) => {
    const newTime = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  const changeSpeed = (speed) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setPlaybackSpeed(speed);
    setShowSettings(false);
  };

  const toggleFullscreen = () => {
    if (!playerRef.current) return;
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleSubscribeClick = () => {
    if (subscriptionStatus) {
      UnsubscribeMutation.mutate(video?.owner?._id);
    } else {
      setSubscribed(!subscribed);
      subscribeMutation.mutate(video?.owner?._id);
    }
  };

  if (!videoData || !video) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      </div>
    );
  }

  const progress = duration ? (currentTime / duration) * 100 : 0;
  const pill =
    "flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold transition";

  return (
    <div className="mx-auto max-w-[1800px] px-4 py-5 lg:px-8 lg:py-6">
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* LEFT SIDE */}
        <main className="animate-fade min-w-0">
          {/* VIDEO PLAYER */}
          <div
            ref={playerRef}
            className="group relative aspect-video w-full overflow-hidden rounded-3xl bg-black shadow-2xl shadow-indigo-900/20 ring-1 ring-black/10"
          >
            <video
              ref={videoRef}
              src={video.videoFile}
              className="h-full w-full"
              onLoadedMetadata={() => setDuration(videoRef.current.duration)}
              onTimeUpdate={() => setCurrentTime(videoRef.current.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onClick={togglePlay}
            />

            {/* Big center play (when paused) */}
            {!isPlaying && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-indigo-600 shadow-2xl backdrop-blur">
                  <Play size={32} className="ml-1 fill-current" />
                </span>
              </div>
            )}

            {/* CUSTOM CONTROLS */}
            <div
              className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-3 pt-12 transition-opacity duration-300 sm:px-5 ${
                isPlaying
                  ? "opacity-0 focus-within:opacity-100 group-hover:opacity-100"
                  : "opacity-100"
              }`}
            >
              {/* PROGRESS BAR */}
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleProgressChange}
                className="range-modern mb-3 w-full"
                style={{
                  background: `linear-gradient(to right,#818cf8 ${progress}%,rgba(255,255,255,.25) ${progress}%)`,
                }}
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    onClick={togglePlay}
                    className="cursor-pointer text-white transition hover:scale-110 hover:text-indigo-300"
                  >
                    {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                  </button>

                  {/* VOLUME */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleMute}
                      className="cursor-pointer text-white transition hover:text-indigo-300"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX size={20} />
                      ) : (
                        <Volume2 size={20} />
                      )}
                    </button>

                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="range-modern hidden w-20 sm:block"
                      style={{
                        background: `linear-gradient(to right,#fff ${(isMuted ? 0 : volume) * 100}%,rgba(255,255,255,.25) ${(isMuted ? 0 : volume) * 100}%)`,
                      }}
                    />
                  </div>

                  <span className="whitespace-nowrap text-xs font-medium tabular-nums text-white/90 sm:text-sm">
                    {formatDuration(currentTime)} / {formatDuration(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* SETTINGS */}
                  <div className="relative">
                    <button
                      onClick={() => setShowSettings(!showSettings)}
                      className="cursor-pointer text-white transition hover:rotate-45 hover:text-indigo-300"
                    >
                      <Settings size={20} />
                    </button>

                    {showSettings && (
                      <div className="animate-pop absolute bottom-full right-0 mb-3 w-44 rounded-2xl bg-zinc-900/95 p-2 text-white shadow-2xl backdrop-blur">
                        <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                          Playback speed
                        </p>
                        {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(
                          (speed) => (
                            <button
                              key={speed}
                              onClick={() => changeSpeed(speed)}
                              className={`block w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-sm transition hover:bg-white/10 ${
                                playbackSpeed === speed
                                  ? "bg-indigo-500/30 font-semibold text-indigo-200"
                                  : ""
                              }`}
                            >
                              {speed}x
                            </button>
                          ),
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={toggleFullscreen}
                    className="cursor-pointer text-white transition hover:scale-110 hover:text-indigo-300"
                  >
                    <Maximize size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* VIDEO TITLE */}
          <h1 className="mt-5 text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
            {video.title}
          </h1>

          {/* OWNER + ACTION BUTTONS */}
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 shadow-md ring-2 ring-white">
                {video?.owner?.avatar ? (
                  <img
                    src={video.owner.avatar}
                    alt={video.owner.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-bold text-white">
                    {video.owner?.fullName?.charAt(0)?.toUpperCase()}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-bold text-zinc-900">
                  {video.owner.fullName}
                </h3>
                <p className="text-xs text-zinc-500">
                  {subscriptioncount ?? 0} subscribers
                </p>
              </div>

              <button
                onClick={handleSubscribeClick}
                className={`ml-2 cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition active:scale-95 ${
                  subscriptionStatus
                    ? "bg-zinc-100 text-zinc-800 ring-1 ring-zinc-200 hover:bg-rose-50 hover:text-rose-600 hover:ring-rose-200"
                    : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 hover:brightness-110"
                }`}
              >
                {subscriptionStatus ? "Unsubscribe" : "Subscribe"}
              </button>
            </div>

            {/* LIKE / DISLIKE / MORE */}
            <div className="flex items-center gap-2">
              <div className="flex overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-200/70">
                <button
                  onClick={() => {
                    likeMutation.mutate();
                  }}
                  className={`${pill} ${
                    likeStatus
                      ? "bg-indigo-100 text-indigo-700"
                      : "text-zinc-700 hover:bg-zinc-200"
                  }`}
                >
                  <ThumbsUp
                    size={18}
                    fill={likeStatus ? "currentColor" : "none"}
                  />
                  Like
                  <span className="tabular-nums">{likeCount}</span>
                </button>
                <div className="my-2 w-px bg-zinc-300" />
                <button
                  onClick={() => disLikeMutation.mutate()}
                  className={`${pill} text-zinc-700 hover:bg-zinc-200`}
                  aria-label="Dislike"
                >
                  <ThumbsDown size={18} />
                </button>
              </div>

              <button
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200/70 transition hover:bg-zinc-200"
                aria-label="More"
              >
                <MoreVertical size={18} />
              </button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 sm:p-5">
            <p className="text-sm font-bold text-zinc-900">
              {formatViews(video.views)} views
            </p>
            <p
              className={`mt-2 whitespace-pre-line text-sm leading-6 text-zinc-700 ${
                descOpen ? "" : "line-clamp-3"
              }`}
            >
              {video.description || "No description available."}
            </p>
            <button
              onClick={() => setDescOpen((v) => !v)}
              className="mt-2 cursor-pointer text-sm font-semibold text-indigo-600 hover:underline"
            >
              {descOpen ? "Show less" : "Show more"}
            </button>
          </div>

          {/* COMMENTS */}
          <div className="mt-8">
            <h2 className="text-xl font-extrabold tracking-tight">
              {comments?.length || 0} Comments
            </h2>

            <div className="mt-5 flex gap-3">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 ring-2 ring-white shadow-sm">
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bold text-white">
                    {currentUser?.fullName?.charAt(0)?.toUpperCase() || "👤"}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="w-full border-b-2 border-zinc-200 bg-transparent px-1 py-2 text-sm outline-none transition placeholder:text-zinc-400 focus:border-indigo-500"
                />

                <Comment
                  comment={comment}
                  setComment={setComment}
                  videoId={video._id}
                  comments={comments}
                />
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT SIDE */}
        <aside className="no-scrollbar space-y-3 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto">
          <h2 className="text-xl font-extrabold tracking-tight">Up next</h2>

          {videosData
            .filter((v) => v._id !== video._id)
            .map((data, index) => (
              <div
                key={data._id || index}
                onClick={() => {
                  setVideoDATA(data);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group flex cursor-pointer gap-3 rounded-2xl p-2 transition hover:bg-white hover:shadow-md hover:shadow-indigo-500/5"
              >
                <div className="relative aspect-video w-40 shrink-0 overflow-hidden rounded-xl bg-zinc-200 sm:w-44">
                  <img
                    src={data.thumbnail}
                    alt={data.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur">
                    {formatDuration(data.duration)}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 transition group-hover:text-indigo-700">
                    {data.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-5 w-5 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500">
                      {data.owner?.avatar && (
                        <img
                          src={data.owner.avatar}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <span className="truncate text-xs font-medium text-zinc-500">
                      {data.owner.fullName}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {formatViews(data.views)} views
                  </p>
                </div>

                <button
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-500 opacity-0 transition hover:bg-zinc-100 group-hover:opacity-100"
                  aria-label="More"
                >
                  <MoreVertical size={16} />
                </button>
              </div>
            ))}
        </aside>
      </div>
    </div>
  );
}

export default VideoPlayer;
