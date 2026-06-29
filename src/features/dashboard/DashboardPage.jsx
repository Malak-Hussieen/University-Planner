import React from "react";
import { useUI, useCourses } from "@/store";
import WelcomeHeader from "./WelcomeHeader";
import AnalyticsSummary from "./AnalyticsSummary";
import CourseProgressRing from "@/features/courses/CourseProgressRing";
import { CardSkeleton, StatSkeleton } from "@/components/skeleton/Skeleton";

function Section({ label, children }) {
  return (
    <section aria-labelledby={`section-${label}`}>
      <h2
        id={`section-${label}`}
        className="label-eyebrow mb-3"
      >
        {label}
      </h2>
      {children}
    </section>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-8 animate-pulse">
      <div className="card-glass p-6 flex flex-col gap-3">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-7 w-56" />
        <div className="skeleton h-3 w-40" />
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <div className="card-glass p-5 xl:col-span-2">
          <div className="skeleton h-24 w-full" />
        </div>
        {[0, 1, 2, 3].map((i) => <StatSkeleton key={i} />)}
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => <CardSkeleton key={i} lines={3} />)}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { isHydrated } = useUI();
  const courses = useCourses();

  if (!isHydrated) {
    return (
      <div className="page-container py-8">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-8">
      <WelcomeHeader />
      <Section label="Analytics">
        <AnalyticsSummary />
      </Section>
      <Section label="Course Progress">
        <CourseProgressRing courses={courses} />
      </Section>
    </div>
  );
}
