"use client";

import { cn } from "@/lib/utils";

type LoaderProps = {
  className?: string;
  size?: number;
};

export function Loader({ className, size = 20 }: LoaderProps) {
  const dimension = `${size}px`;
  return (
    <span
      className={cn(
        "inline-block animate-spin rounded-full border-1 border-primary/30 border-t-primary",
        className
      )}
      style={{ width: dimension, height: dimension }}
      aria-label="Loading"
      role="status"
    />
  );
}


