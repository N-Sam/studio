"use client";

import { useState } from "react";
import { SendMoneyForm, type SendMoneyFormValues } from "@/components/send-money-form";
import { ConfirmationScreen } from "@/components/confirmation-screen";
import { ResultScreen } from "@/components/result-screen";
import { Icons } from "@/components/icons";
import { Loader2 } from "lucide-react";
import { getConfirmationMessage } from "@/app/actions";
import { Card, CardContent } from "@/components/ui/card";

type Step = "entry" | "confirmation" | "loading" | "result";

interface TransactionResult {
  success: boolean;
  message: string;
}

export default function Home() {
  const [step, setStep] = useState<Step>("entry");
  const [formData, setFormData] = useState<SendMoneyFormValues | null>(null);
  const [transactionResult, setTransactionResult] = useState<TransactionResult | null>(null);

  const handleFormSubmit = (values: SendMoneyFormValues) => {
    setFormData(values);
    setStep("confirmation");
  };

  const handleConfirm = async () => {
    if (!formData) return;
    setStep("loading");

    const success = Math.random() > 0.2; // 80% success rate
    const message = await getConfirmationMessage({
      phoneNumber: formData.phoneNumber,
      amount: formData.amount,
      success,
    });
    
    setTransactionResult({ success, message });
    setStep("result");
  };

  const handleBack = () => {
    setStep("entry");
  };

  const handleReset = () => {
    setStep("entry");
    setFormData(null);
    setTransactionResult(null);
  };

  const renderStep = () => {
    switch (step) {
      case "entry":
        return <SendMoneyForm onFormSubmit={handleFormSubmit} />;
      case "confirmation":
        return (
          formData && (
            <ConfirmationScreen
              phoneNumber={formData.phoneNumber}
              amount={formData.amount}
              onConfirm={handleConfirm}
              onBack={handleBack}
            />
          )
        );
      case "loading":
        return (
          <Card className="w-full max-w-md shadow-lg">
            <CardContent className="flex flex-col items-center justify-center gap-4 p-12">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Processing your transaction...</p>
            </CardContent>
          </Card>
        );
      case "result":
        return (
          transactionResult && (
            <ResultScreen
              success={transactionResult.success}
              message={transactionResult.message}
              onReset={handleReset}
            />
          )
        );
      default:
        return null;
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="flex flex-col items-center gap-4 text-center mb-8">
        <Icons.logo className="h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          CASHlink
        </h1>
        <p className="max-w-md text-muted-foreground">
          A fast, simple, and secure way to send money to friends and family.
        </p>
      </div>
      <div className="w-full max-w-md transition-all duration-300">
        {renderStep()}
      </div>
    </main>
  );
}
