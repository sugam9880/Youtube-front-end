import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { useNavigate } from "react-router-dom";
import { ListPlus, Clock, EyeOff, Flag, ThumbsUp } from "lucide-react";
import { usePlayListStore } from "../store/playListStore.js";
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

export default function LikedVideos() {
  const [openMenu, setOpenMenu] = useState(null);
  const setVideoData = usePlayListStore((state) => state.setVideoData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);
  const navigate = useNavigate();
  const url = import.meta.env.VITE_LIKED_VIDEOS_URL;
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["likedVidoes"],
    queryFn: () => fetchWithAuth(url),
  });
  if (isPending) {
    return (
      <Page>
        <VideoGridSkeleton />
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
  const video = data?.data?.like;
  console.log("original", data);
  console.log(video);

  const showPlayLists = (data) => {
    console.log("addToPlayList", data);
    navigate("/PlayListName");
    setVideoData(data);
  };

  return (
    <Page>
      <PageTitle
        title="Liked videos"
        subtitle="Everything you've given a thumbs up"
      />
      {video && video.length > 0 ? (
        <VideoGrid>
          {video.map((data, index) => (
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
                  onClick: () => console.log("Save To Watch Later", data),
                },
                {
                  label: "Not interested",
                  icon: EyeOff,
                  onClick: () => console.log("Not Interested", data),
                },
                {
                  label: "Report",
                  icon: Flag,
                  onClick: () => console.log("Report", data),
                },
              ]}
            />
          ))}
        </VideoGrid>
      ) : (
        <EmptyState
          icon={ThumbsUp}
          title="Your liked videos will appear here"
          text="Tap the like button on any video to save it here."
        />
      )}
    </Page>
  );
}
