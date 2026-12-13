import { useForm } from "react-hook-form";
import Input from "../Input/input.jsx";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  User,
  AtSign,
  Mail,
  Lock,
  ImagePlus,
  Upload,
  ArrowRight,
} from "lucide-react";
// import AuthShell from "../ui/AuthShell";
import AuthShell from "../AuthShell/AuthShell.jsx";

const fieldCls =
  "h-12 w-full rounded-xl border border-zinc-200 bg-white pl-11 pr-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";
const iconCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-indigo-500";
const labelCls = "mb-1.5 block text-sm font-semibold text-zinc-700";
const errCls = "mt-1.5 text-xs font-medium text-rose-500";

export default function SignUp() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const avatarFile = watch("avatar");
  const coverFile = watch("coverImage");

  const signUpMutation = useMutation({
    mutationFn: async (userInfo) => {
      const formData = new FormData();
      formData.append("fullName", userInfo.fullName);
      formData.append("userName", userInfo.userName);
      formData.append("email", userInfo.email);
      formData.append("password", userInfo.password);
      formData.append("avatar", userInfo.avatar[0]);
      formData.append("coverImage", userInfo.coverImage[0]);
      const response = await fetch(
        import.meta.env.VITE_CREATE_ACCOUNT_REGISTER_URL,
        {
          method: "POST",
          body: formData,
        },
      );
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || "Registration failed");
      }
      return response.json();
    },
    onMutate: () => {
      navigate("/loadingPage");
    },
    onSuccess: (result) => {
      queryClient.setQueryData(["user"], result);
      console.log(result);
      reset();
      navigate("/accountCreated_Successully");
    },
    onError: (error) => {
      console.error(error, error.message);
    },
  });
  const Register = (userInfo) => {
    signUpMutation.mutate(userInfo);
  };

  const dropzone = (label, files, name, rules, error) => (
    <div>
      <label className={labelCls}>{label}</label>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/60 px-4 py-3 transition hover:border-indigo-300 hover:bg-indigo-50/40">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
          {files?.[0] ? <Upload size={18} /> : <ImagePlus size={18} />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-zinc-700">
            {files?.[0]?.name || `Choose ${label.toLowerCase()}`}
          </span>
          <span className="block text-xs text-zinc-400">
            PNG, JPG up to 10MB
          </span>
        </span>
        <Input
          {...register(name, rules)}
          type="file"
          accept="image/*"
          className="sr-only"
        />
      </label>
      {error && <p className={errCls}>{error.message}</p>}
    </div>
  );

  return (
    <AuthShell
      wide
      title="Create account"
      subtitle="Join today and start sharing your videos"
      footer={
        <>
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="cursor-pointer font-semibold text-indigo-600 hover:underline"
          >
            Sign in
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit(Register)} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Full Name</label>
            <div className="group relative">
              <User size={18} className={iconCls} />
              <Input
                {...register("fullName", {
                  minLength: {
                    value: 3,
                    message: "Must be atleast 3 characters",
                  },
                })}
                placeholder="Enter Your Name"
                className={fieldCls}
              />
            </div>
            {errors.fullName && (
              <p className={errCls}>{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className={labelCls}>Username</label>
            <div className="group relative">
              <AtSign size={18} className={iconCls} />
              <Input
                {...register("userName", {
                  required: "Username is required",
                  minLength: { value: 3, message: "Must be unique" },
                })}
                placeholder="Choose a username"
                className={fieldCls}
              />
            </div>
            {errors.userName && (
              <p className={errCls}>{errors.userName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className={labelCls}>Email</label>
          <div className="group relative">
            <Mail size={18} className={iconCls} />
            <Input
              {...register("email", {
                required: "Email is required!",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Please enter a valid email address",
                },
              })}
              placeholder="Enter Your Email"
              className={fieldCls}
            />
          </div>
          {errors.email && <p className={errCls}>{errors.email.message}</p>}
        </div>

        <div>
          <label className={labelCls}>Password</label>
          <div className="group relative">
            <Lock size={18} className={iconCls} />
            <Input
              placeholder="Password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 7,
                  message:
                    "Must be atleast 7 characters with alphabet, numbers and symbol",
                },
              })}
              className={fieldCls}
            />
          </div>
          {errors.password && (
            <p className={errCls}>{errors.password.message}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {dropzone(
            "Avatar",
            avatarFile,
            "avatar",
            { required: "Avatar is required" },
            errors.avatar,
          )}
          {dropzone(
            "Cover Image",
            coverFile,
            "coverImage",
            { required: "Cover image is required" },
            errors.coverImage,
          )}
        </div>

        <button
          type="submit"
          className="group mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:brightness-110 active:scale-[0.98]"
        >
          Create account
          <ArrowRight
            size={18}
            className="transition group-hover:translate-x-1"
          />
        </button>
      </form>
    </AuthShell>
  );
}
