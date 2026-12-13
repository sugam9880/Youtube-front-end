import { useMutation, useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Pencil,
  Moon,
  KeyRound,
  LogOut,
  X,
  Upload,
  Camera,
  User,
} from "lucide-react";

function Toggle({ on, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
        on ? "bg-gradient-to-r from-indigo-600 to-violet-600" : "bg-zinc-300"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
          on ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

export default function Setting() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  // UI STATES
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showImageMenu, setShowImageMenu] = useState(false);
  const [pwMismatch, setPwMismatch] = useState(false);

  // REFERENCES
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const updateUserInfoMutation = useMutation({
    mutationFn: async (userInfo) => {
      const response = await fetchWithAuth(
        import.meta.env.VITE_UPDATE_ACCOOUNT_DETAILS_URL,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: userInfo.fullName,
            userName: userInfo.userName,
          }),
        },
      );
      if (!response.success) {
        throw new Error(response.message || "something went wrong");
      }
      return response;
    },
    onMutate: () => {
      console.log("Loading....");
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["userDetails"], data);
      reset();
      setShowEditProfile(false);
      console.log("userInfoData", data);
    },
    onError: (error) => {
      console.error(error, error.message);
    },
  });
  const updateUserPasswordMutation = useMutation({
    mutationFn: async (password) => {
      const response = await fetchWithAuth(
        import.meta.env.VITE_CHANGE_PASSWORD_URL,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldPassword: password.oldPassword,
            newPassword: password.newPassword,
          }),
        },
      );
      if (!response.success) {
        throw new Error("something went wrong with updating user details");
      }
      return response;
    },
    onMutate: () => {
      console.log("Loading....");
    },
    onSuccess: (data) => {
      reset();
      setShowEditPassword(false);
      console.log("passwod data", data);
    },
    onError: (error) => {
      console.error(error, error.message);
    },
  });
  const channelFetch = import.meta.env.VITE_CHANNEL_FETCH_APIURL;
  const {
    data: channelData,
    isPending: channelIsPending,
    isError: channelIsError,
    error: channelError,
  } = useQuery({
    queryKey: ["channel"],
    queryFn: () => fetchWithAuth(channelFetch),
  });

  if (channelIsPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      </div>
    );
  }
  if (channelIsError) {
    return (
      <p className="p-6 text-rose-600">
        Error: {channelError?.message || String(channelError)}
      </p>
    );
  }
  const userInfo = channelData?.data?.channel[0];

  // IMAGE UPLOAD
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setProfileImage(imageURL);
  };

  // OPEN CAMERA
  const openCamera = async () => {
    setShowCamera(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.log("Camera access denied:", error);
    }
  };

  // TAKE REAL-TIME PICTURE
  const takePicture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageURL = canvas.toDataURL("image/png");

    setProfileImage(imageURL);

    closeCamera();
  };

  // CLOSE CAMERA
  const closeCamera = () => {
    const video = videoRef.current;

    if (video?.srcObject) {
      const tracks = video.srcObject.getTracks();

      tracks.forEach((track) => track.stop());

      video.srcObject = null;
    }

    setShowCamera(false);
  };

  const changefullNameAndUserName = (data) => {
    updateUserInfoMutation.mutate(data);
  };
  const changePassword = (data) => {
    if (data.newPassword === data.confirmPassword) {
      setPwMismatch(false);
      updateUserPasswordMutation.mutate(data);
    } else {
      setPwMismatch(true);
    }
  };

  const handleLogOut = () => {
    navigate("/logout");
  };

  // ---------- style helpers ----------
  const avatarSrc = profileImage || userInfo?.avatar;
  const card = `rounded-3xl border p-5 shadow-sm transition-colors duration-300 sm:p-7 ${
    darkMode ? "border-zinc-800 bg-zinc-900/80" : "border-zinc-200/80 bg-white"
  }`;
  const muted = darkMode ? "text-zinc-400" : "text-zinc-500";
  const iconBox = darkMode
    ? "bg-indigo-500/15 text-indigo-300"
    : "bg-indigo-50 text-indigo-600";
  const field = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-4 ${
    darkMode
      ? "border-zinc-700 bg-zinc-800 text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:ring-indigo-500/20"
      : "border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-400 focus:ring-indigo-100"
  }`;
  const modalCard = `animate-rise w-full max-w-md rounded-3xl p-6 shadow-2xl ${
    darkMode ? "bg-zinc-900 text-white" : "bg-white text-zinc-900"
  }`;
  const closeBtn = `flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${
    darkMode ? "hover:bg-zinc-800" : "hover:bg-zinc-100"
  }`;
  const primaryBtn =
    "w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-[0.98]";

  return (
    <div
      className={`min-h-[calc(100vh-4rem)] px-4 py-8 transition-colors duration-300 sm:px-6 lg:px-10 ${
        darkMode ? "bg-zinc-950 text-white" : "bg-zinc-50 text-zinc-900"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight">
          Settings
        </h1>

        {/* PROFILE */}
        <div className={`${card} animate-rise`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative mx-auto sm:mx-0">
              <div
                className={`h-28 w-28 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 shadow-xl ring-4 sm:h-32 sm:w-32 ${
                  darkMode ? "ring-zinc-800" : "ring-white"
                }`}
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-white">
                    <User size={44} />
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowImageMenu((v) => !v)}
                aria-label="Change photo"
                className={`absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-4 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md transition hover:scale-110 ${
                  darkMode ? "border-zinc-900" : "border-white"
                }`}
              >
                <Plus size={18} strokeWidth={3} />
              </button>

              {showImageMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowImageMenu(false)}
                  />
                  <div
                    className={`animate-pop absolute left-0 top-full z-20 mt-3 w-52 rounded-2xl border p-1.5 shadow-2xl ${
                      darkMode
                        ? "border-zinc-700 bg-zinc-800"
                        : "border-zinc-200 bg-white"
                    }`}
                  >
                    <button
                      onClick={() => {
                        setShowImageMenu(false);
                        fileInputRef.current?.click();
                      }}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        darkMode ? "hover:bg-zinc-700" : "hover:bg-zinc-100"
                      }`}
                    >
                      <Upload size={16} /> Upload image
                    </button>
                    <button
                      onClick={() => {
                        setShowImageMenu(false);
                        openCamera();
                      }}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        darkMode ? "hover:bg-zinc-700" : "hover:bg-zinc-100"
                      }`}
                    >
                      <Camera size={16} /> Take a picture
                    </button>
                  </div>
                </>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h2 className="truncate text-2xl font-extrabold tracking-tight">
                {userInfo?.fullName}
              </h2>
              <p className={`mt-1 truncate text-sm ${muted}`}>
                @{userInfo?.userName}
              </p>
            </div>

            <button
              onClick={() => setShowEditProfile(true)}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                darkMode
                  ? "border-zinc-700 hover:bg-zinc-800"
                  : "border-zinc-200 hover:bg-zinc-50"
              }`}
            >
              <Pencil size={15} /> Edit
            </button>
          </div>
        </div>

        {/* APPEARANCE */}
        <div className={`${card} mt-5`}>
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBox}`}
            >
              <Moon size={18} />
            </span>
            <div>
              <h2 className="text-lg font-bold">Appearance</h2>
              <p className={`text-sm ${muted}`}>
                Change how your YouTube clone looks.
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold">Dark Theme</p>
              <p className={`text-sm ${muted}`}>
                Switch between light and dark mode.
              </p>
            </div>
            <Toggle
              on={darkMode}
              onClick={() => setDarkMode((prev) => !prev)}
            />
          </div>
        </div>

        {/* CHANGE PASSWORD */}
        <div className={`${card} mt-5`}>
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBox}`}
            >
              <KeyRound size={18} />
            </span>
            <div>
              <h2 className="text-lg font-bold">Change Password</h2>
              <p className={`text-sm ${muted}`}>
                Update your account password.
              </p>
            </div>
          </div>

          <button
            className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-95"
            onClick={() => {
              setShowEditPassword(true);
            }}
          >
            Change Password
          </button>
        </div>

        {/* LOGOUT */}
        <div className={`${card} mt-5`}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
              <LogOut size={18} />
            </span>
            <div>
              <h2 className="text-lg font-bold">Logout</h2>
              <p className={`text-sm ${muted}`}>
                Sign out of your account on this device.
              </p>
            </div>
          </div>

          <button
            className="mt-5 cursor-pointer rounded-xl border border-rose-500 px-5 py-2.5 text-sm font-bold text-rose-500 transition hover:bg-rose-500 hover:text-white active:scale-95"
            onClick={handleLogOut}
          >
            Logout
          </button>
        </div>
      </div>

      {/* EDIT PROFILE POPUP */}
      {showEditProfile && (
        <div
          className="animate-fade fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-sm"
          onClick={() => setShowEditProfile(false)}
        >
          <form
            onSubmit={handleSubmit(changefullNameAndUserName)}
            className="w-full max-w-md"
          >
            <div className={modalCard} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold">Edit Profile</h2>
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  className={closeBtn}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className={field}
                  {...register("fullName", {
                    minLength: { value: 3, message: "Must be filled" },
                  })}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className={field}
                  {...register("userName", {
                    required: "please fill this box",
                    minLength: { value: 3, message: "must be unique" },
                  })}
                />
                {errors.userName && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.userName.message}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-semibold">Dark Theme</p>
                  <p className={`text-sm ${muted}`}>Use dark appearance</p>
                </div>
                <Toggle
                  on={darkMode}
                  onClick={() => setDarkMode((prev) => !prev)}
                />
              </div>

              <button type="submit" className={`${primaryBtn} mt-6`}>
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CHANGE PASSWORD POPUP */}
      {showEditPassword && (
        <div
          className="animate-fade fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-sm"
          onClick={() => setShowEditPassword(false)}
        >
          <form
            onSubmit={handleSubmit(changePassword)}
            className="w-full max-w-md"
          >
            <div className={modalCard} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold">Change Password</h2>
                <button
                  type="button"
                  onClick={() => setShowEditPassword(false)}
                  className={closeBtn}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold">
                  Old Password
                </label>
                <input
                  type="password"
                  placeholder="Old Password"
                  className={field}
                  {...register("oldPassword", {
                    minLength: { value: 3, message: "Must be filled" },
                  })}
                />
                {errors.oldPassword && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.oldPassword.message}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="New Password"
                  className={field}
                  {...register("newPassword", {
                    required: "please fill this box",
                    minLength: { value: 3, message: "must be unique" },
                  })}
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className={field}
                  {...register("confirmPassword", {
                    required: "please fill this box",
                    minLength: { value: 3, message: "must be unique" },
                  })}
                />
                {pwMismatch && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    New password and confirm password don't match.
                  </p>
                )}
              </div>

              <button type="submit" className={`${primaryBtn} mt-6`}>
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CAMERA POPUP */}
      {showCamera && (
        <div className="animate-fade fixed inset-0 z-[80] flex items-center justify-center bg-zinc-950/70 px-4 backdrop-blur-sm">
          <div
            className={`animate-rise w-full max-w-lg rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-zinc-900 text-white" : "bg-white"
            }`}
          >
            <h2 className="mb-4 text-lg font-extrabold">
              Take Profile Picture
            </h2>

            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="aspect-video w-full rounded-2xl bg-black object-cover"
            />

            <canvas ref={canvasRef} className="hidden" />

            <div className="mt-4 flex gap-3">
              <button
                onClick={takePicture}
                className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                Take Picture
              </button>

              <button
                onClick={closeCamera}
                className={`flex-1 cursor-pointer rounded-xl border py-3 text-sm font-semibold transition ${
                  darkMode
                    ? "border-zinc-700 hover:bg-zinc-800"
                    : "border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
