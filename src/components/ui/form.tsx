"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-brown-dark mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "block w-full rounded-md border border-brown/30 bg-ivory text-brown-dark placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent transition-all disabled:bg-beige/50",
          error && "border-brown/50 focus:ring-brown",
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-brown-dark">{error}</p>
      )}
    </div>
  );
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ className, label, error, id, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-brown-dark mb-1"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          "block w-full rounded-md border border-brown/30 bg-ivory text-brown-dark placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent transition-all disabled:bg-beige/50 min-h-[100px]",
          error && "border-brown/50 focus:ring-brown",
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-brown-dark">{error}</p>
      )}
    </div>
  );
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({ className, label, error, id, children, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-brown-dark mb-1"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={cn(
          "block w-full rounded-md border border-brown/30 bg-ivory text-brown-dark placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent transition-all disabled:bg-beige/50 appearance-none",
          error && "border-brown/50 focus:ring-brown",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1 text-xs text-brown-dark">{error}</p>
      )}
    </div>
  );
}
