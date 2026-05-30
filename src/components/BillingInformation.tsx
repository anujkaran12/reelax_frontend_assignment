import { CustomFields } from "./CustomField";

const billingFields = [
  {
    label: "Company Name",
    placeholder: "Company Name",
    value: "Reelax Media Pvt. Ltd.",
  },
  {
    label: "Email",
    placeholder: "Email",
    value: "abhigyan.pandey@getreelax.com",
  },
  {
    label: "GST Number",
    placeholder: "GST Number",
    value: "27AABCU9603R1ZX",
    optional: true,
  },
  {
    label: "PAN Number",
    placeholder: "PAN Number",
    value: "AABCU9603R",
    optional: true,
  },
  { label: "Premise/House no.", placeholder: "Premise/House no." },
  { label: "Street", placeholder: "Street" },
  { label: "State", placeholder: "Select state", type: "select" as const },
  { label: "City", placeholder: "Select city", type: "select" as const },
  { label: "Country", placeholder: "Country", value: "India" },
  { label: "Pin Code", placeholder: "Pincode" },
];

export const BillingInformation = () => {
  return (
    <section className="rounded-lg bg-(--color-surface) px-4 py-6 shadow-sm sm:px-6 sm:py-7 md:px-8">
      <h1 className="text-2xl font-bold text-(--color-text-primary)">
        Review your details
      </h1>
      <h2 className="mt-5 text-base font-medium text-(--color-text-heading-muted)">
        Billing Information
      </h2>

      <div className="mt-6 grid gap-x-5 gap-y-5 md:grid-cols-2">
        {billingFields.map((field) => (
          <CustomFields
            key={field.label}
            label={field.label}
            placeholder={field.placeholder}
            value={field.value}
            optional={field.optional}
            type={field.type}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-(--color-border) pt-6 sm:flex-row sm:justify-end">
        <button className="p-2.5 rounded-md border border-(--color-border) px-4 text-sm font-semibold text-(--color-text-primary) transition hover:bg-(--color-surface-muted)">
          Cancel
        </button>
        <button className="p-2.5 rounded-md bg-(--color-primary) px-4 text-sm font-medium text-(--color-surface) transition hover:bg-(--color-primary-hover)">
          Save Details
        </button>
      </div>
    </section>
  );
};
