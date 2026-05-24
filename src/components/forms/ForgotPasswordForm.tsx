import { useState } from "react";
import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, CheckCircle, ArrowLeft, Mail, AlertCircle, Loader2, Send } from "lucide-react"
import { t } from "i18next";
import { useTranslation } from "react-i18next";
const schema = z.object({
  email: z
    .string()
    .email(t("forgotPassword.errors.invalidEmail")),
});

type FormData = z.infer<typeof schema>;

const ForgotPasswordForm = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    try {
      setLoading(true);

      // fake delay
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setSuccess(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">

  {/* Logo */}
  <div className="flex flex-col items-center mb-8">
    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
      <FileText size={20} className="text-blue-600" />
    </div>
    <h1 className="text-[17px] font-semibold text-gray-900">{t("forgotPassword.title")}</h1>
    <p className="text-xs text-gray-400 mt-1">{t("forgotPassword.subtitle")}</p>
  </div>

  {/* Card */}
  <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7">

    {success ? (

      <div className="flex flex-col items-center gap-4 py-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
          <CheckCircle size={18} className="text-emerald-600" />
        </div>
        <div className="text-center">
          <p className="text-[13px] font-medium text-gray-800">Reset link sent</p>
          <p className="text-xs text-gray-400 mt-1">Check your email inbox</p>
        </div>
        <Link
          to="/login"
          className="h-9 px-5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[13px] font-medium text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1.5"
        >
          <ArrowLeft size={13} />
          Back to Login
        </Link>
      </div>

    ) : (

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
           {t("forgotPassword.email")}
          </label>
          <div className="relative">
            <Mail size={14} className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
            <input
              type="email"
             placeholder={t("forgotPassword.placeholders.email")}
              {...register("email")}
              className="w-full h-[38px] ps-8 pr-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
            />
          </div>
          {errors.email && (
            <p className="text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle size={11} />
              {errors.email.message}
            </p>
          )}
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
    {t("forgotPassword.buttons.sending")}
  </>
) : (
  <>
    <Send size={13} />
    {t("forgotPassword.buttons.send")}
  </>
)}
        </button>

        {/* Back */}
        <div className="flex justify-center pt-1">
          <Link
            to="/login"
            className="text-[11px] text-blue-500 hover:text-blue-700 transition-colors flex items-center gap-1"
          >
            <ArrowLeft size={11} />
            {t("forgotPassword.buttons.backToLogin")}
          </Link>
        </div>

      </form>

    )}

  </div>

</div>
  );
};

export default ForgotPasswordForm;