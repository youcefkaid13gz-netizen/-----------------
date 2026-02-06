import { BeneficiaryForm } from "@/components/beneficiaries/beneficiary-form";

export default function NewBeneficiaryPage() {
  return (
    <div className="flex justify-center items-start py-8">
        <div className="w-full max-w-2xl">
            <BeneficiaryForm />
        </div>
    </div>
  );
}
