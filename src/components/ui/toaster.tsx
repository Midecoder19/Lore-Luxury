"use client";

import * as React from "react";
import { ToastProvider } from "@/components/ui/toast";

export function Toaster() {
  return (
    <ToastProvider>
      <div className="fixed bottom-0 right-0 z-50 p-6" />
    </ToastProvider>
  );
}
