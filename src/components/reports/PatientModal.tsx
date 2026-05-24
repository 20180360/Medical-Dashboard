import type { User } from "../../types/user";
import { useTranslation } from "react-i18next";

type Props = {
  user: User | null;
  onClose: () => void;
};

const PatientModal = ({ user, onClose }: Props) => {
  const { t } = useTranslation();

  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-lg">
        
        <div className="flex items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-gray-500">
              {t("modal.patient")} #{user.id}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <p>
            {t("modal.email")}: {user.email}
          </p>

          <p>
            {t("modal.phone")}: {user.phone}
          </p>

          <p>
            {t("modal.gender")}: {user.gender}
          </p>

          <p>
            {t("modal.age")}: {user.age}
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-2xl"
        >
          {t("modal.close")}
        </button>
      </div>
    </div>
  );
};

export default PatientModal;