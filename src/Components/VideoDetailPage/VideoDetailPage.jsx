import { useForm } from "react-hook-form";
import Input from "../Input/input.jsx";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import {
  UploadCloud,
  Film,
  ImagePlus,
  PlayCircle,
  AlertCircle,
} from "lucide-react";

export default function VideoDetailsPage() {
  const [videoPreview, setVideoPreview] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const uploadMutation = useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("videoFile", data.videoFile[0]);
      formData.append("thumbnail", data.thumbnail[0]);

      const response = await fetch(import.meta.env.VITE_UPLOAD_VIDEO_URL, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData);
      }

      return response.json();
    },
    onMutate: () => {
      navigate("/loadingPage");
    },
    onSuccess: (resData) => {
      reset();
      navigate("/accountCreated_Successully");
    },
    onError: () => {
      console.error("error");
    },
  });

  const upload = (data) => {
    uploadMutation.mutate(data);
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    } else {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
        setVideoPreview(null);
      }
    }
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview);
      }
      const url = URL.createObjectURL(file);
      setThumbnailPreview(url);
    } else {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview);
        setThumbnailPreview(null);
      }
    }
  };

  // Reload video when URL changes
  useEffect(() => {
    if (videoRef.current && videoPreview) {
      videoRef.current.load();
    }
  }, [videoPreview]);

  // register() returns its own onChange — call it AND our preview handler
  const videoReg = register("videoFile", {
    required: "videoFile is required",
  });
  const thumbReg = register("thumbnail");

  const labelCls = "mb-2 block text-sm font-semibold text-zinc-700";
  const fieldCls =
    "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";
  const errCls =
    "mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-500";
  const previewBox =
    "relative mt-3 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-50";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit(upload)}
        className="animate-rise rounded-3xl border border-zinc-200/70 bg-white p-6 shadow-xl shadow-zinc-900/5 sm:p-8"
      >
        <div className="mb-8 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <UploadCloud size={24} />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
              Upload video
            </h2>
            <p className="text-sm text-zinc-500">
              Share your latest creation with the world.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* LEFT: details */}
          <div className="space-y-5">
            <div>
              <label className={labelCls}>
                Title <span className="text-rose-500">*</span>
              </label>
              <Input
                placeholder="video title"
                {...register("title", {
                  minLength: {
                    value: 3,
                    message: "Must be atleast 3 characters",
                  },
                  required: "title is required",
                })}
                className={fieldCls}
              />
              {errors.title && (
                <p className={errCls}>
                  <AlertCircle size={13} />
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelCls}>
                Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={6}
                placeholder="description"
                {...register("description", {
                  minLength: {
                    value: 3,
                    message: "Must be a reasonable description",
                  },
                  required: "description is required",
                })}
                className={`${fieldCls} resize-none`}
              />
              {errors.description && (
                <p className={errCls}>
                  <AlertCircle size={13} />
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelCls}>
                Video file <span className="text-rose-500">*</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/60 px-4 py-3 transition hover:border-indigo-300 hover:bg-indigo-50/40">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                  <Film size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-zinc-700">
                    {videoPreview
                      ? "Video selected — click to change"
                      : "Choose a video"}
                  </span>
                  <span className="block text-xs text-zinc-400">
                    MP4, WebM, MOV
                  </span>
                </span>
                <Input
                  type="file"
                  placeholder="video"
                  accept="video/*"
                  {...videoReg}
                  onChange={(e) => {
                    videoReg.onChange(e);
                    handleVideoChange(e);
                  }}
                  className="sr-only"
                />
              </label>
              {errors.videoFile && (
                <p className={errCls}>
                  <AlertCircle size={13} />
                  {errors.videoFile.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelCls}>
                Thumbnail{" "}
                <span className="font-normal text-indigo-500">(optional)</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/60 px-4 py-3 transition hover:border-indigo-300 hover:bg-indigo-50/40">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                  <ImagePlus size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-zinc-700">
                    {thumbnailPreview
                      ? "Thumbnail selected — click to change"
                      : "Choose a thumbnail"}
                  </span>
                  <span className="block text-xs text-zinc-400">
                    PNG or JPG
                  </span>
                </span>
                <Input
                  type="file"
                  placeholder="thumbnail"
                  accept="image/*"
                  {...thumbReg}
                  onChange={(e) => {
                    thumbReg.onChange(e);
                    handleThumbnailChange(e);
                  }}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* RIGHT: previews */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-zinc-700">
                Video preview
              </p>
              <div className={previewBox}>
                {videoPreview ? (
                  <video
                    ref={videoRef}
                    className="h-full w-full bg-black object-cover"
                    controls
                    key={videoPreview}
                  >
                    <source src={videoPreview} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-zinc-400">
                    <PlayCircle size={48} strokeWidth={1.5} />
                    <span className="text-xs font-medium">
                      Your video will appear here
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-700">
                Thumbnail preview
              </p>
              <div className={previewBox}>
                {thumbnailPreview ? (
                  <img
                    src={thumbnailPreview}
                    alt="Thumbnail preview"
                    className="h-full w-full object-cover"
                    key={thumbnailPreview}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-zinc-400">
                    <Film size={40} strokeWidth={1.5} />
                    <span className="text-xs font-medium">
                      Video thumbnail preview
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={uploadMutation.isPending}
          className="mt-8 flex h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <UploadCloud size={20} />
          {uploadMutation.isPending ? "Uploading..." : "Publish video"}
        </button>
      </form>
    </div>
  );
}
