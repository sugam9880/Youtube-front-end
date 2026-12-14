import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Loading from "../Loading/loading";
import { useNavigate } from "react-router-dom";
import { ListPlus, Clock, EyeOff, Trash2, Clapperboard } from "lucide-react";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { usePlayListStore } from "../store/playListStore.js";
import { useVideoStore } from "../store/videoData_persis.js";
// import VideoCard from "../ui/VideoCard";
// import { VideoCard } from "../VideoCard/VideoCard.jsx";      //////////////////////
import VideoCard from "../VideoCard/VideoCard.jsx";

import {
  Page,
  PageTitle,
  VideoGrid,
  EmptyState,
} from "../UI_State/Ui_State.jsx";

export default function MyVidoes() {
  const queryClient = useQueryClient();
  const [openMenu, setOpenMenu] = useState(null);
  const setVideoData = usePlayListStore((state) => state.setVideoData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);
  const navigate = useNavigate();
  const videoDeleteMutation = useMutation({
    mutationFn: async (videoId) => {
      const response = await fetch(
        // `http://localhost:8000/api/v1/video/deletevideo/${videoId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/video/deletevideo/${videoId}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      if (!response.ok) {
        throw new Error("something went wrong");
      }
      return await response.json();
    },
    onSuccess: (data) => {
      console.log("successfullt deleted the video", data);
      queryClient.invalidateQueries({
        queryKey: ["userVideos"],
      });
    },
  });
  const url = import.meta.env.VITE_USER_VIDEOS;
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["userVideos"],
    queryFn: () => fetchWithAuth(url),
  });

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return (
      <Page>
        <h2 className="text-rose-600">Error: {error.message}</h2>
      </Page>
    );
  }
  const videoData = data?.data?.user[0]?.userVideos;
  console.log("original video", data);

  if (!videoData) {
    throw new Error(console.error("something went wrong"));
  }
  console.log("myVideos", videoData);

  const showPlayLists = (data) => {
    console.log("addToPlayList", data);
    navigate("/PlayListName");
    setVideoData(data);
  };

  return (
    <Page>
      {videoData && videoData.length > 0 ? (
        <>
          <PageTitle
            title="Your videos"
            subtitle={`${videoData.length} uploaded`}
          />
          <VideoGrid>
            {videoData.map((data, index) => (
              <VideoCard
                key={index}
                data={data}
                avatar={data.owner?.avatar}
                ownerName={data.owner?.fullName}
                onOpen={() => {
                  setVideoDATA(data);
                  navigate("/videoPlaying/watch");
                }}
                menuOpen={openMenu === index}
                onToggleMenu={() =>
                  setOpenMenu(openMenu === index ? null : index)
                }
                onCloseMenu={() => setOpenMenu(null)}
                menuItems={[
                  {
                    label: "Add to playlist",
                    icon: ListPlus,
                    onClick: () => showPlayLists(data),
                  },
                  {
                    label: "Save to Watch Later",
                    icon: Clock,
                    onClick: () => console.log("Save to Watch Later", data),
                  },
                  {
                    label: "Not interested",
                    icon: EyeOff,
                    onClick: () => console.log("Not Interested", data),
                  },
                  {
                    label: "Delete video",
                    icon: Trash2,
                    danger: true,
                    onClick: () => videoDeleteMutation.mutate(data._id),
                  },
                ]}
              />
            ))}
          </VideoGrid>
        </>
      ) : (
        <EmptyState
          icon={Clapperboard}
          title="Upload your first video"
          text="Click the Create button at the top to get started."
        />
      )}
    </Page>
  );
}
