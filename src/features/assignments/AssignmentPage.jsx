import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useAssignments, useUI } from "@/store";
import { selectFiltered } from "@/store/selectors/assignmentSelectors";
import { useDebounce } from "@/hooks/useDebounce";
import AssignmentBoard from "./AssignmentBoard";
import AssignmentFilters from "./AssignmentFilters";
import AssignmentModal from "./AssignmentModal";
import { AssignmentRowSkeleton } from "@/components/skeleton/Skeleton";

const EMPTY_FILTERS = { query: "", priority: "", courseId: "", status: "" };

export default function AssignmentPage() {
  const assignments = useAssignments();
  const { isHydrated } = useUI();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [modalOpen, setModalOpen] = useState(false);

  const debouncedQuery = useDebounce(filters.query, 300);
  const filtered = useMemo(
    () => selectFiltered(assignments, { ...filters, query: debouncedQuery }),
    [assignments, filters, debouncedQuery]
  );

  const filteredAssignments = useMemo(() => ({
    ids: filtered.map((a) => a.id),
    entities: Object.fromEntries(filtered.map((a) => [a.id, a])),
  }), [filtered]);

  const mergeFilter = (patch) => setFilters((prev) => ({ ...prev, ...patch }));
  const clearFilters = () => setFilters(EMPTY_FILTERS);

  if (!isHydrated) {
    return (
      <div className="page-container py-8 flex flex-col gap-3">
        {[0, 1, 2, 3].map((i) => <AssignmentRowSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className="page-container py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="label-eyebrow mb-0.5">Assignments</p>
          <h1 className="font-display text-xl font-semibold text-ink-bright">
            {filtered.length} task{filtered.length !== 1 ? "s" : ""}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <AssignmentFilters
            filters={filters}
            onChange={mergeFilter}
            onClear={clearFilters}
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setModalOpen(true)}
            className="
              flex items-center gap-1.5 px-3 py-1.5 rounded-chip
              bg-neon text-void text-xs font-semibold
              shadow-neon-sm hover:bg-neon-soft
              transition-colors duration-[100ms]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60
            "
          >
            <Plus size={13} aria-hidden="true" />
            New task
          </motion.button>
        </div>
      </div>

      <AssignmentBoard assignments={filteredAssignments} />

      <AssignmentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
