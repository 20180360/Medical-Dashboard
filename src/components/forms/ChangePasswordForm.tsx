import { useState } from "react";
import { useForm } from "react-hook-form";
import { KeyRound, CheckCircle, AlertCircle, Loader2, ArrowLeft } from "lucide-react"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
const schema = z
  .object({
    oldPassword: z
      .string()
      .min(
        6,
        t("changePassword.validation.oldPasswordRequired")
      ),

    newPassword: z
      .string()
      .min(
        6,
        t("changePassword.validation.newPasswordMin")
      ),

    confirmPassword: z
      .string()
      .min(
        6,
        t("changePassword.validation.confirmPasswordRequired")
      ),
  })
  .refine(
    (data) =>
      data.newPassword === data.confirmPassword,
    {
      message: t(
        "changePassword.validation.passwordsNotMatch"
      ),
      path: ["confirmPassword"],
    }
  );

type FormData = z.infer<typeof schema>;

const ChangePasswordForm = () => {
  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();
  const { t } = useTranslation();
  const [showPasswords, setShowPasswords] =
    useState({
      old: false,
      new: false,
      confirm: false,
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    try {
      setLoading(true);

      // fake api delay
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setSuccess(true);

reset();

setTimeout(() => {
  navigate("/login");
}, 1500);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm p-8">

  {/* Header */}
  <div className="mb-7">
    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
      <KeyRound size={18} className="text-blue-600" />
    </div>
    <h2 className="text-[17px] font-semibold text-gray-900">{t("changePassword.title")}</h2>
    <p className="text-xs text-gray-400 mt-1">{t("changePassword.subtitle")}</p>
  </div>

  {/* Success */}
  {success && (
    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 rounded-xl mb-6 text-sm">
      <CheckCircle size={15} />
      {t("changePassword.success")}
    </div>
  )}

  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

    {/* Old Password */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
        {t("changePassword.oldPassword")}
      </label>
      <div className="relative">
         <input
          type={showPasswords.old ? "text" : "password"}
          placeholder={t("changePassword.placeholders.oldPassword")}
          {...register("oldPassword")}
          className="w-full h-[38px] px-3 pe-16 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPasswords({ ...showPasswords, old: !showPasswords.old })}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-[11px] font-medium text-blue-500 hover:text-blue-700 transition-colors"
        >
         {showPasswords.old
  ? t("changePassword.hide")
  : t("changePassword.show")}
        </button>
      </div>
      {errors.oldPassword && (
        <p className="text-[11px] text-red-500 flex items-center gap-1">
          <AlertCircle size={11} />
          {errors.oldPassword.message}
        </p>
      )}
    </div>

    {/* New Password */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
        {t("changePassword.newPassword")}
      </label>
      <div className="relative">
      <input
          type={showPasswords.new ? "text" : "password"}
         placeholder={t("changePassword.placeholders.newPassword")}
          {...register("newPassword")}
          className="w-full h-[38px] px-3 pr-16 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-[11px] font-medium text-blue-500 hover:text-blue-700 transition-colors"
        >
          {showPasswords.new
  ? t("changePassword.hide")
  : t("changePassword.show")}
        </button>
      </div>
      {errors.newPassword && (
        <p className="text-[11px] text-red-500 flex items-center gap-1">
          <AlertCircle size={11} />
          {errors.newPassword.message}
        </p>
      )}
    </div>

    {/* Confirm Password */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
        {t("changePassword.confirmPassword")}
      </label>
      <div className="relative">
        <input
          type={showPasswords.confirm ? "text" : "password"}
          placeholder={t("changePassword.placeholders.confirmPassword")}
          {...register("confirmPassword")}
          className="w-full h-[38px] px-3 pr-16 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-[11px] font-medium text-blue-500 hover:text-blue-700 transition-colors"
        >
{showPasswords.confirm
  ? t("changePassword.hide")
  : t("changePassword.show")}
        </button>
      </div>
      {errors.confirmPassword && (
        <p className="text-[11px] text-red-500 flex items-center gap-1">
          <AlertCircle size={11} />
          {errors.confirmPassword.message}
        </p>
      )}
    </div>

    {/* Buttons */}
    <div className="flex flex-col gap-2 pt-2">
      <button
        type="submit"
        disabled={loading}
        className="h-9 w-full rounded-lg border border-blue-100 bg-blue-50 hover:bg-blue-100 text-[13px] font-medium text-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
     {loading ? (
  <>
    <Loader2 size={13} className="animate-spin" />
    {t("changePassword.buttons.updating")}
  </>
) : (
  <>
    <KeyRound size={13} />
    {t("changePassword.buttons.changePassword")}
  </>
)}
      </button>

      <Link
        to="/login"
        className="h-9 w-full rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[13px] font-medium text-gray-500 hover:text-gray-700 transition-colors flex items-center justify-center gap-2"
      >
        <ArrowLeft size={13} />
        {t("changePassword.buttons.backToLogin")}
      </Link>
    </div>

  </form>
</div>
  );
};

export default ChangePasswordForm;


