import FormField from "./FormField";

type ServiceFieldsProps = {
  values: [string, string, string];
  onChange: (index: 0 | 1 | 2, value: string) => void;
  errors: Partial<Record<"services.0" | "services.1" | "services.2", string>>;
};

export default function ServiceFields({
  values,
  onChange,
  errors,
}: ServiceFieldsProps) {
  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-medium text-foreground">Leistungen</legend>
      {values.map((value, index) => {
        const field = `services.${index}` as "services.0" | "services.1" | "services.2";
        return (
          <FormField
            key={field}
            id={`service-${index}`}
            label={`Leistung ${index + 1}`}
            value={value}
            placeholder={`z. B. Leistung ${index + 1}`}
            error={errors[field]}
            onChange={(next) => onChange(index as 0 | 1 | 2, next)}
          />
        );
      })}
    </fieldset>
  );
}
