// import FileUploadWithValidation from "./Components/fileUploader/fileuploader";
import { Routes, Route } from "react-router-dom";
import Home from "./Components/Home/home.jsx";
import AppLayout from "./Components/Layout/AppLayout.jsx";
import Login from "./Components/Login/login.jsx";
import SignUp from "./Components/Signup/SignUp.jsx";
import Loading from "./Components/Loading/loading.jsx";
// import Success from "../../frotntend/src/Components/SignUp.jsx/success.jsx";
import Success from "./Components/SuccessMessage/success.jsx";
import Subscription from "./Components/Subscription/Subscription.jsx";
import Mychannel from "./Components/MyChannel/MyChannel.jsx";
import History from "./Components/History/History.jsx";
import LikedVideos from "./Components/LikedVideo/LikedVideo.jsx";
import MyPlayList from "./Components/PlayList/playList.jsx";
import Setting from "./Components/Setting/Setting.jsx";
import VideoDetailsPage from "./Components/VideoDetailPage/VideoDetailPage.jsx";
import Logout from "./Components/Logout/logout.jsx";
import MyVidoes from "./Components/MyVideos/MyVideos.jsx";
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer.jsx";
import ShowNameOf_existingPlaylist_and_createPlayList from "./Components/PlayList/showNameOf_existingPlaylist_and_createPlayList.jsx";
import ShowPlayList from "./Components/PlayList/showPlayList.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="/subscriptions" element={<Subscription />} />
          <Route path="/channel" element={<Mychannel />} />
          <Route path="/history" element={<History />} />
          <Route path="/playlists" element={<MyPlayList />} />
          <Route path="/liked-videos" element={<LikedVideos />} />
          <Route path="/your-videos" element={<MyVidoes />} />
          <Route path="/settings" element={<Setting />} />
          <Route path="/setVideoDetails" element={<VideoDetailsPage />} />
          <Route path="/videoPlaying/watch" element={<VideoPlayer />} />
          <Route path="/liked-videos" element={<LikedVideos />} />
          <Route
            path="/PlayListName"
            element={<ShowNameOf_existingPlaylist_and_createPlayList />}
          />
          <Route
            path="/PlayList_Videos/:playListId"
            element={<ShowPlayList />}
          />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/loadingPage" element={<Loading />} />
        <Route path="/accountCreated_Successully" element={<Success />} />
      </Routes>

      {/* <button className="cursor-pointer" onClick={hanndleRegister}>submit</button> */}
    </>
  );
}

export default App;
