import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Input from "../Input/input";
import AuthShell from "../AuthShell/AuthShell.jsx";

const fieldCls =
  "h-12 w-full rounded-xl border border-zinc-200 bg-white pl-11 pr-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";
const iconCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-indigo-500";

export default function Login() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();

  const login = async (data) => {
    navigate("/loadingPage");
    if (!data) return;

    const userData = {
      userName: data.userName,
      email: data.email,
      password: data.password,
    };

    const response = await fetch(
      import.meta.env.VITE_LOGIN_URL, // .env variables
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
        credentials: "include",
      },
    );

    const result = await response.json();
    if (result.statusCode == 200 && result.data) {
      navigate("/");
    }
  };
  const signUp = () => {
    navigate("/signUp");
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Login to continue to your account"
      footer={
        <>
          Don't have an account?{" "}
          <button
            type="button"
            onClick={signUp}
            className="cursor-pointer font-semibold text-indigo-600 hover:underline"
          >
            Sign up
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit(login)} className="flex flex-col gap-5">
        {/* Username */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-700">
            Username
          </label>
          <div className="group relative">
            <User size={18} className={iconCls} />
            <Input
              placeholder="userName"
              {...register("userName", {
                required: "userName is required",
                minLength: { value: 3, message: "Must be unique" },
              })}
              className={fieldCls}
            />
          </div>
          {errors.userName && (
            <p className="mt-1.5 text-xs font-medium text-rose-500">
              {errors.userName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-700">
            Email
          </label>
          <div className="group relative">
            <Mail size={18} className={iconCls} />
            <Input
              type="email"
              placeholder="email"
              {...register("email", {
                required: "email is required",
                minLength: { message: "Must be unique" },
              })}
              className={fieldCls}
            />
          </div>
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-700">
            Password
          </label>
          <div className="group relative">
            <Lock size={18} className={iconCls} />
            <Input
              type={showPw ? "text" : "password"}
              placeholder="password"
              {...register("password", {
                required: "password is required",
                minLength: {
                  value: 7,
                  message:
                    "Must contain 7 character with alphabet, numbers and symbol",
                },
              })}
              className={`${fieldCls} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
            >
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 text-xs font-medium text-rose-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="-mt-1 flex justify-end">
          <button
            type="button"
            className="cursor-pointer text-sm font-semibold text-indigo-600 hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:brightness-110 active:scale-[0.98]"
        >
          Sign in
          <ArrowRight
            size={18}
            className="transition group-hover:translate-x-1"
          />
        </button>
      </form>
    </AuthShell>
  );
}
