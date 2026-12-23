"use client";

import * as React from "react";
import { Toaster, toast as sonnerToast } from "sonner";

export { toast } from "sonner";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster
        position="bottom-right"
        richColors
        className="top-[unset] bottom-[unset]"
        toastOptions={{
          className: "bg-brown text-ivory border border-brown-dark",
          descriptionClassName: "text-beige/80",
        }}
      />
      {children}
    </>
  );
}
