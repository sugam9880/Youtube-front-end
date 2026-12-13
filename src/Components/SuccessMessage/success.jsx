import { useLocation } from "react-router-dom";
import SuccessMessage from "../SuccessMessage/successMessage";

const presets = {
  accountCreated: {
    title: "Account created!",
    message: "Your account is ready. Sign in to start exploring.",
    primary: { label: "Sign in", to: "/login" },
    secondary: { label: "Back to home", to: "/" },
  },
  login: {
    title: "Welcome back!",
    message: "You're signed in. Taking you to your feed...",
    redirectTo: "/",
    redirectAfter: 2200,
    primary: { label: "Go to home now", to: "/" },
  },
  videoUploaded: {
    title: "Video uploaded!",
    message: "Your video was published successfully.",
    primary: { label: "View your videos", to: "/your-videos" },
    secondary: { label: "Upload another", to: "/setVideoDetails" },
  },
  videoDeleted: {
    title: "Video deleted",
    message: "The video was removed successfully.",
    redirectTo: "/your-videos",
    redirectAfter: 2500,
    primary: { label: "Back to your videos", to: "/your-videos" },
  },
  playlistDeleted: {
    title: "Playlist deleted",
    message: "The playlist was removed successfully.",
    redirectTo: "/playlists",
    redirectAfter: 2500,
    primary: { label: "Back to playlists", to: "/playlists" },
  },
};

export default function Success() {
  const { state } = useLocation();
  const preset = presets[state?.type] || presets.accountCreated;

  return <SuccessMessage {...preset} />;
}
