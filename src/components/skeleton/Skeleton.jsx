import React from "react";
import { cn } from "@/lib/utils";

/** Base shimmer block — compose into page-specific skeletons */
export default function Skeleton({ className, ...props }) {
  return <div className={cn("skeleton", className)} aria-hidden="true" {...props} />;
}

/** Full card skeleton with shimmer header + body lines */
export function CardSkeleton({ lines = 2 }) {
  return (
    <div className="card-glass p-4 space-y-3" aria-hidden="true">
      <Skeleton className="h-4 w-2/3" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-3" style={{ width: `${100 - i * 15}%` }} />
      ))}
    </div>
  );
}

/** Stat card skeleton */
export function StatSkeleton() {
  return (
    <div className="card-glass p-4 space-y-2" aria-hidden="true">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-8 w-24" />
      <Skeleton className="h-1.5 w-full rounded-pill" />
    </div>
  );
}

/** Assignment row skeleton */
export function AssignmentRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3" aria-hidden="true">
      <Skeleton className="h-4 w-4 rounded-sm shrink-0" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-2.5 w-1/2" />
      </div>
      <Skeleton className="h-5 w-14 rounded-chip shrink-0" />
    </div>
  );
}
