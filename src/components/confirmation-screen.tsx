"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Send } from "lucide-react";

interface ConfirmationScreenProps {
  phoneNumber: string;
  amount: number;
  onConfirm: () => void;
  onBack: () => void;
}

export function ConfirmationScreen({ phoneNumber, amount, onConfirm, onBack }: ConfirmationScreenProps) {
  return (
    <Card className="w-full max-w-md shadow-lg animate-in fade-in duration-300">
      <CardHeader className="text-center">
        <CardTitle>Confirm Transfer</CardTitle>
        <CardDescription>Please review the details before sending.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4 rounded-lg border bg-card p-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">You are sending</p>
            <p className="text-4xl font-bold text-primary">{formatCurrency(amount)}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">To</p>
            <p className="text-lg font-medium">{phoneNumber}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <Button variant="outline" onClick={onBack} className="w-full">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={onConfirm} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            Confirm & Send
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
