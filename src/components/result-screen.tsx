"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2, XCircle, RotateCw } from "lucide-react";

interface ResultScreenProps {
  success: boolean;
  message: string;
  onReset: () => void;
}

export function ResultScreen({ success, message, onReset }: ResultScreenProps) {
  return (
    <Card className="w-full max-w-md text-center shadow-lg animate-in fade-in duration-300">
      <CardHeader>
        {success ? (
          <CheckCircle2 className="mx-auto h-16 w-16 text-accent animate-in fade-in zoom-in-75 duration-500" />
        ) : (
          <XCircle className="mx-auto h-16 w-16 text-destructive animate-in fade-in zoom-in-75 duration-500" />
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">
            {success ? "Transfer Successful" : "Transfer Failed"}
          </h2>
          <p className="text-muted-foreground px-4">{message}</p>
        </div>
        <Button onClick={onReset} className="w-full">
          <RotateCw className="mr-2 h-4 w-4" />
          Send Another Payment
        </Button>
      </CardContent>
    </Card>
  );
}
