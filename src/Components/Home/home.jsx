import { useQuery, useMutation } from "@tanstack/react-query";
import { getAllVideos } from "../Fetch/fetch.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ListPlus, Clock, EyeOff, Flag, Film } from "lucide-react";
import { usePlayListStore } from "../store/playListStore.js";
import { useUserStore } from "../store/userInfoStore.js";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { useVideoStore } from "../store/videoData_persis.js";
import VideoCard from "../VideoCard/VideoCard.jsx";
import {
  Page,
  PageTitle,
  VideoGrid,
  VideoGridSkeleton,
  ErrorState,
  EmptyState,
} from "../UI_State/Ui_State.jsx";

export default function Home() {
  const setVideoData = usePlayListStore((state) => state.setVideoData);
  const setUserData = useUserStore((state) => state.setUserData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);

  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(null);
  const updateViewMutation = useMutation({
    mutationFn: async (videoId) => {
      const responseforViews = await fetch(
        // `http://localhost:8000/api/v1/video/updateView/${videoId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/video/updateView/${videoId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (!responseforViews.ok) {
        throw new Error("something went wrong", responseforViews.status);
      }
      const responseforWatchHistory = await fetch(
        // `http://localhost:8000/api/v1/video/updateHistory/${videoId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/video/updateHistory/${videoId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        },
      );
      if (!responseforWatchHistory.ok) {
        console.log("something went wrong");
      }
      const views = await responseforViews.json();
      const watchHistory = await responseforWatchHistory.json();

      return {
        views,
        watchHistory,
      };
    },
    onMutate: () => {
      console.log("pending......");
    },
    onSuccess: (data) => {
      console.log("views", data.views);
      console.log("views", data.watchHistory);
    },
  });
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["AllVideos"],
    queryFn: getAllVideos,
  });

  const channelFetch = import.meta.env.VITE_CHANNEL_FETCH_APIURL; // .env variables
  const {
    data: channelData,
    isPending: channelIsPending,
    isError: channelIsError,
    error: channelError,
  } = useQuery({
    queryKey: ["channel"],
    queryFn: () => fetchWithAuth(channelFetch),
  });

  // All videos Data
  if (isPending)
    return (
      <Page>
        <VideoGridSkeleton />
      </Page>
    );
  if (isError)
    return (
      <Page>
        <ErrorState error={error} />
      </Page>
    );
  const video = data?.data?.video; // need to transfer
  if (!video) {
    return (
      <Page>
        <EmptyState icon={Film} title="Video not found" />
      </Page>
    );
  }

  // UserInformation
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
  const userInfo = channelData?.data?.channel[0];
  console.log("userInfo", userInfo);

  setUserData(userInfo);

  const showPlayLists = (data) => {
    navigate("/PlayListName");
    setVideoData(data);
  };

  return (
    <Page>
      {video && video.length > 0 ? (
        <>
          <PageTitle
            title="Discover"
            subtitle={`${video.length} videos picked for you`}
          />
          <VideoGrid>
            {video.map((data, index) => (
              <VideoCard
                key={data._id || index}
                data={data}
                avatar={data.owner?.avatar}
                ownerName={data.owner?.fullName}
                onOpen={() => {
                  setVideoDATA(data);
                  navigate("/videoPlaying/watch");
                  updateViewMutation.mutate(data._id);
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
                    onClick: () => console.log("Save to Watch Later", data._id),
                  },
                  {
                    label: "Not interested",
                    icon: EyeOff,
                    onClick: () => console.log("Not interested", data._id),
                  },
                  {
                    label: "Report",
                    icon: Flag,
                    onClick: () => console.log("Report", data._id),
                  },
                ]}
              />
            ))}
          </VideoGrid>
        </>
      ) : (
        <EmptyState
          icon={Film}
          title="No videos found"
          text="Nothing has been uploaded yet."
        />
      )}
    </Page>
  );
}
