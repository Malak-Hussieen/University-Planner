import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import TopNav from "@/components/layout/TopNav";
import PageWrapper from "@/components/layout/PageWrapper";
import DashboardPage from "@/features/dashboard/DashboardPage";
import AssignmentPage from "@/features/assignments/AssignmentPage";
import CalendarPage from "@/features/calendar/CalendarPage";
import ExamsPage from "@/features/exams/ExamsPage";
import CoursesPage from "@/features/courses/CoursesPage";
import NotesPage from "@/features/notes/NotesPage";

const PAGES = {
  dashboard: DashboardPage,
  assignments: AssignmentPage,
  calendar: CalendarPage,
  exams: ExamsPage,
  courses: CoursesPage,
  notes: NotesPage,
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const ActivePage = PAGES[activePage] ?? DashboardPage;

  return (
    <div className="min-h-screen bg-void flex flex-col font-body">
      <TopNav activePage={activePage} onNavigate={setActivePage} />
      <main id="main-content" className="flex-1 pt-[48px] overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <PageWrapper key={activePage}>
            <ActivePage />
          </PageWrapper>
        </AnimatePresence>
      </main>
    </div>
  );
}
