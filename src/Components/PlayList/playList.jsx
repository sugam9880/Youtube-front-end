import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import Input from "../Input/input.jsx";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Plus, ListVideo, MoreVertical, Pencil, Trash2, X } from "lucide-react";
import { usePlayListStore } from "../store/playListStore.js";
import { toast } from "../store/toastStore.js";
import {
  Page,
  ErrorState,
  EmptyState,
  PageTitle,
} from "../UI_State/Ui_State.jsx";

const covers = [
  "from-indigo-500 to-violet-600",
  "from-fuchsia-500 to-rose-500",
  "from-sky-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
];

const fieldCls =
  "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

export default function MyPlayList() {
  const [showForm, setshowForm] = useState(false);
  const [showOptions, setShowOptions] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setPlayListId = usePlayListStore((state) => state.setPlayListId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const createPlaylistUrl =
    // "http://localhost:8000/api/v1/playlist/PlayList/createPlayList";
    "https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/createPlayList";

  const createPlayListMutation = useMutation({
    mutationFn: (playListInfo) => {
      const userData = {
        name: playListInfo.name,
        description: playListInfo.description,
      };

      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      };

      return fetchWithAuth(createPlaylistUrl, options);
    },

    // After playlist is successfully created
    onSuccess: (data) => {
      // Refetch all playlists
      queryClient.invalidateQueries({
        queryKey: ["allPlayLists"],
      });

      // Optional cache update
      queryClient.setQueryData(["playListData"], data);

      reset();
      setshowForm(false);
      toast.success("Playlist created successfully");

      navigate("/playlists");
    },

    onError: (error) => {
      console.error("Playlist creation failed:", error);
      toast.error("Couldn't create the playlist");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ playListId }) =>
      fetchWithAuth(
        // `http://localhost:8000/api/v1/playlist/PlayList/deletePlayList/${playListId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/deletePlayList/${playListId}`,
        {
          method: "DELETE",
        },
      ),

    onSuccess: (data) => {
      console.log("delete successfullt", data);
      queryClient.invalidateQueries({ queryKey: ["allPlayLists"] });
      toast.success("Playlist deleted");
    },
    onError: () => {
      toast.error("Couldn't delete the playlist");
    },
  });

  const getallplaylist =
    // "http://localhost:8000/api/v1/playlist/PlayList/getAllPlayList";
    "https://you-tube-backend-ufwy.onrender.com/api/v1/playlist/PlayList/getAllPlayList";

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["allPlayLists"],
    queryFn: () => fetchWithAuth(getallplaylist),
  });

  if (isPending) {
    return (
      <Page>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="shimmer h-60 rounded-3xl" />
          ))}
        </div>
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
  console.log("playListData", data);

  // SUBMIT
  const submit = (playListInfo) => {
    if (!playListInfo) return;
    createPlayListMutation.mutate(playListInfo);
  };

  // CHECK IF PLAYLIST EXISTS
  const hasPlaylist = data?.statusCode === 200; // check main data

  const playList_info = data?.data?.playList; // main data
  if (playList_info?.[0]?._id) {
    setPlayListId(playList_info[0]._id);
  }

  return (
    <Page>
      {/* NO PLAYLIST */}
      {!hasPlaylist && (
        <EmptyState
          icon={ListVideo}
          title="No playlists yet"
          text="Group your favourite videos together in one place."
        >
          <button
            onClick={() => setshowForm(true)}
            className="mt-6 flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:scale-95"
          >
            <Plus size={18} strokeWidth={2.5} />
            Create playlist
          </button>
        </EmptyState>
      )}

      {/* PLAYLISTS */}
      {hasPlaylist && (
        <>
          <PageTitle
            title="Your playlists"
            subtitle={`${playList_info?.length || 0} collections`}
          >
            <button
              onClick={() => setshowForm(true)}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 active:scale-95"
            >
              <Plus size={16} strokeWidth={2.5} />
              New playlist
            </button>
          </PageTitle>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {playList_info && playList_info.length > 0
              ? playList_info.map((data, index) => (
                  <div
                    key={data._id || index}
                    onClick={() => {
                      navigate(`/PlayList_Videos/${data._id}`);
                    }}
                    className={`group animate-rise relative cursor-pointer rounded-3xl border border-zinc-200/80 bg-white shadow-sm transition-shadow duration-300 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 ${
                      showOptions === data._id ? "z-20" : ""
                    }`}
                  >
                    {/* Cover */}
                    <div
                      className={`relative flex aspect-video items-center justify-center overflow-hidden rounded-t-3xl bg-gradient-to-br ${
                        covers[index % covers.length]
                      }`}
                    >
                      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" />
                      <div className="absolute -bottom-8 -left-6 h-32 w-32 rounded-full bg-white/10" />
                      <ListVideo
                        size={44}
                        className="relative text-white/90 transition duration-500 group-hover:scale-110"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-black/25 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                        Playlist
                      </span>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-zinc-900 transition group-hover:text-indigo-700">
                          {data?.name}
                        </h2>

                        {/* Three dots */}
                        <div className="relative shrink-0">
                          <button
                            type="button"
                            aria-label="Playlist options"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowOptions((prev) =>
                                prev === data._id ? "" : data._id,
                              );
                            }}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                          >
                            <MoreVertical size={18} />
                          </button>

                          {showOptions === data._id && (
                            <>
                              <div
                                className="fixed inset-0 z-10"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowOptions("");
                                }}
                              />
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="animate-pop absolute right-0 top-10 z-30 w-52 rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-900/10"
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowOptions("");
                                    console.log("Edit Playlist:", data._id);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
                                >
                                  <Pencil size={16} className="text-zinc-400" />
                                  Edit playlist
                                </button>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowOptions("");
                                    deleteMutation.mutate({
                                      playListId: data?._id,
                                    });
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                                >
                                  <Trash2 size={16} className="text-rose-400" />
                                  Delete playlist
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                        {data?.description}
                      </p>
                    </div>
                  </div>
                ))
              : null}

            {/* CREATE PLAYLIST CARD */}
            <button
              onClick={() => setshowForm(true)}
              className="group flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-300 bg-white/60 text-zinc-500 transition duration-300 hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-700"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 transition duration-300 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white">
                <Plus size={26} />
              </span>
              <span className="mt-3 text-base font-semibold">
                Create playlist
              </span>
            </button>
          </div>
        </>
      )}

      {/* CREATE PLAYLIST MODAL */}
      {showForm && (
        <div
          className="animate-fade fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-sm"
          onClick={() => setshowForm(false)}
        >
          <div
            className="animate-rise w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                  <ListVideo size={20} />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight">
                  New playlist
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setshowForm(false)}
                aria-label="Close"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit(submit)} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-zinc-700">
                  Name
                </label>
                <Input
                  placeholder="Playlist Name"
                  className={fieldCls}
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 3,
                      message: "Name must be at least 3 characters",
                    },
                  })}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-zinc-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Description"
                  className={`${fieldCls} resize-none`}
                  {...register("description", {
                    required: "Description is required",
                  })}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setshowForm(false)}
                  className="cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={createPlayListMutation.isPending}
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {createPlayListMutation.isPending ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Page>
  );
}
