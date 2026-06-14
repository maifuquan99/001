type FormFieldProps = {
  label: string;
  value?: string;
  placeholder?: string;
  type?: string;
};

export function FormField({ label, value, placeholder, type = "text" }: FormFieldProps) {
  return (
    <label className="grid gap-2 text-base font-extrabold leading-6 text-ink">
      <span>{label}</span>
      <input
        className="focus-ring min-h-14 rounded-lg border border-orange-200 bg-white px-4 py-3 text-lg font-semibold leading-7 text-ink"
        defaultValue={value}
        placeholder={placeholder}
        type={type}
      />
    </label>
  );
}
