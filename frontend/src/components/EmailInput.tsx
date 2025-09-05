import { Textarea } from "@/components/ui/textarea";

export function EmailInput({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled: boolean;
}) {
  return (
    <Textarea
      placeholder="Cole o e-mail aqui..."
      className="min-h-[200px] text-base"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
}
