import { UniversalForm } from "@/components/ui/form/universal-form";
import { emailSchema } from "@/components/auth/schemas";
import { emailFields } from "@/common/constants/fields.constant";
import type { EmailStepProps } from "@/components/auth/types";

export function EmailStep({ onEmailSubmit, isLoading }: EmailStepProps) {
  return (
    <UniversalForm
      schema={emailSchema}
      fields={emailFields}
      onSubmit={onEmailSubmit}
      submitButtonText="Send Verification Code"
      loadingText="Sending..."
      isLoading={isLoading}
    />
  );
}
