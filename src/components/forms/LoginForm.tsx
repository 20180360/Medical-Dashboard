import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { User, Lock, Eye, EyeOff, AlertCircle, Loader2, LogIn, FileText } from "lucide-react"
import { t } from "i18next";
import i18n from "../../locales/i18n";

const schema = z.object({
  username: z
    .string()
    .min(3, t("login.errors.usernameRequired")),

  password: z
    .string()
    .min(6, t("login.errors.passwordMin")),
});

type FormData = z.infer<typeof schema>;

const LoginForm = () => {
  const navigate = useNavigate();
const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);

      const response = await axios.post(
  "https://dummyjson.com/auth/login",
  {
    username: data.username,
    password: data.password,
  },
  {
    headers: {
      "Content-Type": "application/json",
    },
  }
);

localStorage.setItem(
  "token",
  response.data.accessToken
);
      navigate("/dashboard");
    } catch (error) {
     alert(t("login.errors.invalidCredentials"))
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="relative flex items-center justify-center min-h-screen bg-gray-50 p-4">

  {/* Language Button */}
  <button
    onClick={() =>
      i18n.changeLanguage(i18n.language === "en" ? "ar" : "en")
    }
    className="absolute top-5 end-5 h-8 w-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-[12px] font-medium text-gray-600 transition-colors shadow-sm"
  >
    {i18n.language === "en" ? "AR" : "EN"}
  </button>

  <div className="w-full max-w-sm">

    {/* Logo / Icon */}
    <div className="flex flex-col items-center mb-8">
      <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
        <FileText size={20} className="text-blue-600" />
      </div>

      <h1 className="text-[17px] font-semibold text-gray-900">
        {t("login.title")}
      </h1>

      <p className="text-xs text-gray-400 mt-1">
        {t("login.subtitle")}
      </p>
    </div>
    {/* Card */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7">

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Username */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
          {t("login.username")}
          </label>
          <div className="relative">
            <User size={14} className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
            <input
              id="username"
              type="text"
              placeholder={t("login.placeholders.username")}
              {...register("username")}
              className="w-full h-[38px] ps-8 pr-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
            />
          </div>
          {errors.username && (
            <p className="text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle size={11} />
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
          {t("login.password")}
          </label>
          <div className="relative">
            <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder={t("login.placeholders.password")}
              {...register("password")}
              className="w-full h-[38px] pl-8 pe-10 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle size={11} />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-[11px] text-blue-500 hover:text-blue-700 transition-colors"
          >
            {t("login.forgotPassword")}
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-9 rounded-lg border border-blue-100 bg-blue-50 hover:bg-blue-100 text-[13px] font-medium text-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
        {loading ? (
  <>
    <Loader2 size={13} className="animate-spin" />
    {t("login.buttons.signingIn")}
  </>
) : (
  <>
    <LogIn size={13} />
    {t("login.buttons.signIn")}
  </>
)}
        </button>

      </form>

    </div>

  </div>

</div>
  );
};

export default LoginForm;