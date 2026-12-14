import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { useNavigate } from "react-router-dom";
import {
  ListPlus,
  Clock,
  Trash2,
  Flag,
  History as HistoryIcon,
} from "lucide-react";
import { usePlayListStore } from "../store/playListStore";
import { useVideoStore } from "../store/videoData_persis";
import VideoCard from "../VideoCard/VideoCard.jsx";
import {
  Page,
  PageTitle,
  VideoGrid,
  VideoGridSkeleton,
  ErrorState,
  EmptyState,
} from "../UI_State/Ui_State.jsx";

export default function History() {
  const [showMenu, setShowMenu] = useState(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setVideoData = usePlayListStore((state) => state.setVideoData);
  const setVideoDATA = useVideoStore((state) => state.setVideoDATA);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["historyVideos"],
    queryFn: () => fetchWithAuth(import.meta.env.VITE_FETCH_WATCHHISTORY_URL),
  });
  const removeVideoMutation = useMutation({
    mutationFn: ({ ownerId, videoId }) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/users/removeVideo/${ownerId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/users/removeVideo/${ownerId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ videoId }),
        },
      ),
    onSuccess: (data) => {
      console.log("videoRemoved", data);
      queryClient.invalidateQueries({
        queryKey: ["historyVideos"],
      });
    },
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
  console.log("historyData", data);
  const historyVideos = data?.data;

  const showPlayLists = (data) => {
    console.log("addToPlayList", data);
    navigate("/PlayListName");
    setVideoData(data);
  };

  return (
    <Page>
      <PageTitle
        title="Watch history"
        subtitle="Videos you've watched recently"
      />
      {historyVideos && historyVideos.length > 0 ? (
        <VideoGrid>
          {historyVideos.map((data, index) => (
            <VideoCard
              key={data._id || index}
              data={data}
              avatar={data.owner?.avatar}
              ownerName={data.owner?.fullName}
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
                  onClick: () => console.log("Save to Watch Later", data._id),
                },
                {
                  label: "Remove from history",
                  icon: Trash2,
                  onClick: () =>
                    removeVideoMutation.mutate({
                      ownerId: data?.owner?._id,
                      videoId: data?._id,
                    }),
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
      ) : (
        <EmptyState
          icon={HistoryIcon}
          title="No watch history"
          text="Videos you watch will show up here."
        />
      )}
    </Page>
  );
}
