import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import PageHeader from "../../components/PageHeader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { authApi, settingsApi } from "../../services/api.js";

const strength = (value = "") => {
  let score = 0;
  if (value.length >= 8) score += 25;
  if (/[A-Z]/.test(value)) score += 25;
  if (/[0-9]/.test(value)) score += 25;
  if (/[^A-Za-z0-9]/.test(value)) score += 25;
  return score;
};

export default function Settings() {
  const { admin, updateAdmin } = useAuth();
  const { register, handleSubmit, reset } = useForm();
  const {
    register: registerAccount,
    handleSubmit: handleAccountSubmit,
    watch,
    reset: resetAccount,
  } = useForm({ defaultValues: { email: admin?.email || "" } });

  const newPassword = watch("password") || "";

  useEffect(() => {
    settingsApi
      .get()
      .then(reset)
      .catch(() => {});
  }, [reset]);

  useEffect(() => {
    if (admin?.email) {
      resetAccount({ email: admin.email });
    }
  }, [admin, resetAccount]);

  const submit = async (data) => {
    await settingsApi.update(data);
    toast.success("Settings saved");
  };

  const accountSubmit = async (data) => {
    try {
      const result = await authApi.updateCredentials(data);
      updateAdmin(result.admin);
      resetAccount({ email: result.admin.email });
      toast.success("Account security updated");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Could not update account security",
      );
    }
  };

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Business details, website assets, integrations, and account security."
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <form
          onSubmit={handleSubmit(submit)}
          className="card grid gap-4 p-5 md:grid-cols-2"
        >
          <h2 className="font-display text-xl font-bold md:col-span-2">
            Business Information
          </h2>
          {[
            "businessName",
            "phone",
            "email",
            "address",
            "facebook",
            "instagram",
            "businessHours",
          ].map((field) => (
            <input
              className="input"
              key={field}
              placeholder={field.replace(/([A-Z])/g, " $1")}
              {...register(field)}
            />
          ))}

          <h2 className="font-display mt-4 text-xl font-bold md:col-span-2">
            Brand Assets
          </h2>
          <input
            className="input"
            placeholder="Logo URL"
            {...register("logo.url")}
          />
          <input
            className="input"
            placeholder="Hero Banner URL"
            {...register("heroBanner.url")}
          />

          <h2 className="font-display mt-4 text-xl font-bold md:col-span-2">
            Website Theme
          </h2>
          <input
            className="input"
            placeholder="Primary Color"
            {...register("theme.primaryColor")}
          />
          <input
            className="input"
            placeholder="Accent Color"
            {...register("theme.accentColor")}
          />

          <h2 className="font-display mt-4 text-xl font-bold md:col-span-2">
            SMTP Settings
          </h2>
          <input
            className="input"
            placeholder="SMTP Host"
            {...register("smtp.host")}
          />
          <input
            className="input"
            placeholder="SMTP Port"
            {...register("smtp.port")}
          />
          <input
            className="input"
            placeholder="SMTP User"
            {...register("smtp.user")}
          />
          <input
            className="input"
            placeholder="From Email"
            {...register("smtp.fromEmail")}
          />

          <h2 className="font-display mt-4 text-xl font-bold md:col-span-2">
            Cloudinary Settings
          </h2>
          <input
            className="input"
            placeholder="Cloud Name"
            {...register("cloudinary.cloudName")}
          />
          <input
            className="input"
            placeholder="Upload Folder"
            {...register("cloudinary.uploadFolder")}
          />

          <button className="btn-primary cursor-pointer md:col-span-2">
            Save Settings
          </button>
        </form>

        <form
          onSubmit={handleAccountSubmit(accountSubmit)}
          className="card h-fit grid gap-4 p-5"
        >
          <h2 className="font-display text-xl font-bold">
            Admin Account Security
          </h2>
          <input
            className="input"
            type="password"
            placeholder="Current Password"
            {...registerAccount("currentPassword", { required: true })}
          />
          <input
            className="input"
            type="email"
            placeholder="New Email"
            {...registerAccount("email")}
          />
          <input
            className="input"
            type="password"
            placeholder="New Password"
            {...registerAccount("password")}
          />
          <input
            className="input"
            type="password"
            placeholder="Confirm Password"
            {...registerAccount("confirmPassword")}
          />
          <div>
            <div className="h-2 overflow-hidden rounded-full bg-[#eadfd1]">
              <div
                className="h-full bg-[#7a4a28] transition-all"
                style={{ width: `${strength(newPassword)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#6b5647]">
              Password strength: {strength(newPassword)}%
            </p>
          </div>
          <button className="btn-primary cursor-pointer">Update Account</button>
        </form>
      </div>
    </>
  );
}
