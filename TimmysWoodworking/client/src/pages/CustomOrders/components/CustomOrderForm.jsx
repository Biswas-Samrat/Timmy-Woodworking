import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { customOrderApi } from "../../../services/api.js";
import ImageUploader from "./ImageUploader.jsx";

const furnitureTypes = [
  "Dining Table",
  "Coffee Table",
  "TV Stand",
  "Bookshelf",
  "Bed Frame",
  "Cabinet",
  "Kitchen Cabinet",
  "Desk",
  "Office Furniture",
  "Outdoor Furniture",
  "Wall Shelf",
  "Custom Design",
  "Other",
];
const roomTypes = [
  "Living Room",
  "Dining Room",
  "Kitchen",
  "Bedroom",
  "Office",
  "Outdoor",
  "Other",
];
const woodTypes = [
  "Oak",
  "Walnut",
  "Maple",
  "Cherry",
  "Pine",
  "Mahogany",
  "Cedar",
  "Birch",
  "Teak",
  "Poplar",
  "Other",
];
const finishes = [
  "Natural",
  "Matte",
  "Gloss",
  "Painted",
  "Stained",
  "Not Sure",
];
const budgets = [
  "Under $500",
  "$500 - $1,500",
  "$1,500 - $3,000",
  "$3,000 - $5,000",
  "$5,000+",
  "Not Sure",
];
const timelines = [
  "ASAP",
  "2 - 4 weeks",
  "1 - 2 months",
  "2 - 4 months",
  "Flexible",
];

const Field = ({ label, children }) => (
  <label className="block">
    <span className="text-sm font-semibold text-[#4d3020]">{label}</span>
    <div className="mt-2">{children}</div>
  </label>
);

export default function CustomOrderForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      unit: "Inches",
      country: "United States",
      installationRequired: "No",
    },
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const submit = async (data) => {
    const payload = new FormData();
    Object.entries(data).forEach(([key, value]) =>
      payload.append(key, value ?? ""),
    );
    files.forEach((file) => payload.append("referenceImages", file));

    setLoading(true);
    try {
      await customOrderApi.create(payload);
      toast.success("Custom request sent. We will reply shortly.");
      reset();
      setFiles([]);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Request could not be sent",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      id="custom-order-form"
      onSubmit={handleSubmit(submit)}
      className="card overflow-hidden"
    >
      <div className="border-b border-[#eadfd1] bg-white p-5 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">
          Premium Quotation Form
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
          Furniture commission request
        </h2>
      </div>

      <div className="grid gap-6 p-5 sm:p-7">
        <section>
          <h3 className="font-display text-xl font-bold">
            Customer Information
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="First Name">
              <input
                className="input"
                {...register("firstName", { required: true })}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-700">
                  First name is required
                </p>
              )}
            </Field>
            <Field label="Last Name">
              <input
                className="input"
                {...register("lastName", { required: true })}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-700">
                  Last name is required
                </p>
              )}
            </Field>
            <Field label="Email">
              <input
                className="input"
                type="email"
                {...register("email", { required: true })}
              />
            </Field>
            <Field label="Phone Number">
              <input
                className="input"
                type="tel"
                {...register("phoneNumber")}
              />
            </Field>
          </div>
        </section>

        <section>
          <h3 className="font-display text-xl font-bold">
            Project Information
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Project Name">
              <input
                className="input"
                {...register("projectName", { required: true })}
              />
            </Field>
            <Field label="Furniture Type">
              <select className="input" {...register("furnitureType")}>
                {furnitureTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Room Type">
              <select className="input" {...register("roomType")}>
                {roomTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Wood">
              <select className="input" {...register("preferredWood")}>
                {woodTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Finish Type">
              <select className="input" {...register("finishType")}>
                {finishes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Budget Range">
              <select className="input" {...register("budgetRange")}>
                {budgets.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Timeline">
              <select className="input" {...register("timeline")}>
                {timelines.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Expected Completion Date">
              <input
                className="input"
                type="date"
                {...register("expectedCompletionDate")}
              />
            </Field>
            <Field label="Unit">
              <select className="input" {...register("unit")}>
                {["Inches", "Feet", "CM", "MM"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {["height", "width", "depth"].map((field) => (
              <Field key={field} label={field}>
                <input
                  className="input"
                  type="number"
                  min="0"
                  step="0.01"
                  {...register(field)}
                />
              </Field>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
            <Field label="Delivery Address">
              <textarea
                className="input min-h-28"
                {...register("deliveryAddress")}
              />
            </Field>
            <Field label="Installation Required?">
              <select className="input" {...register("installationRequired")}>
                <option>No</option>
                <option>Yes</option>
              </select>
            </Field>
          </div>
        </section>

        <ImageUploader files={files} setFiles={setFiles} />

        <section>
          <div className="mb-6">
            <h3 className="font-display text-xl font-bold text-gray-900">
              Project Notes
            </h3>
            <p className="mt-2 text-gray-600">
              Help us understand your vision in detail
            </p>
          </div>

          <div className="space-y-5">
            {/* Main Project Description */}
            <Field label="Describe Your Vision">
              <textarea
                className="input min-h-40 focus:ring-2 focus:ring-[#d4a574]"
                placeholder="Describe every detail of your dream furniture... What's the purpose? What feeling should it evoke? Any specific style inspirations?"
                {...register("details", { required: true })}
              />
              {errors.details && (
                <p className="mt-2 text-xs text-red-700">
                  Please describe your project.
                </p>
              )}
            </Field>

            {/* Special Instructions */}
            <Field label="Special Instructions">
              <textarea
                className="input min-h-28 focus:ring-2 focus:ring-[#d4a574]"
                placeholder="Any special requests? Unique techniques? Material preferences?"
                {...register("specialInstructions")}
              />
            </Field>

            {/* Additional Notes */}
            <Field label="Additional Details">
              <textarea
                className="input min-h-28 focus:ring-2 focus:ring-[#d4a574]"
                placeholder="Budget flexibility? Timeline considerations? Storage needs?"
                {...register("additionalNotes")}
              />
            </Field>

            {/* Checkboxes */}
            <div className="grid gap-3 sm:grid-cols-2 pt-4 border-t border-[#eadfd1]">
              {[
                [
                  "needDesignSuggestions",
                  "Need design suggestions",
                  "We can help refine your ideas",
                ],
                ["urgentProject", "Urgent project", "Mark as priority"],
              ].map(([field, label, description]) => (
                <label
                  key={field}
                  className="group relative overflow-hidden rounded-lg border border-[#eadfd1] bg-gradient-to-br from-white to-[#fbfaf7] px-4 py-3 cursor-pointer transition-all hover:border-[#d4a574] hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1 h-5 w-5 rounded border-[#d4a574] text-[#d4a574] cursor-pointer accent-[#d4a574]"
                      {...register(field)}
                    />
                    <div>
                      <p className="font-semibold text-[#4d3020]">{label}</p>
                      <p className="text-xs text-gray-600">{description}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        <button
          disabled={loading}
          className="btn-primary cursor-pointer text-xs px-3 py-1.5 w-fit"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={14} />
          ) : (
            <Send size={14} />
          )}
          {loading ? "Submitting Request" : "Submit Commission Request"}
        </button>
      </div>
    </form>
  );
}
