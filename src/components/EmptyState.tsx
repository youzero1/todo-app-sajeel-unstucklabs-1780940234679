import { ClipboardList } from 'lucide-react';

type EmptyStateProps = {
  hasFilter: boolean;
};

export default function EmptyState({ hasFilter }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
        <ClipboardList size={28} className="text-brand" />
      </div>
      <h3 className="text-slate-700 font-semibold text-base mb-1">
        {hasFilter ? 'No matching tasks' : 'No tasks yet'}
      </h3>
      <p className="text-slate-400 text-sm">
        {hasFilter
          ? 'Try adjusting your filters or search.'
          : 'Add your first task above to get started!'}
      </p>
    </div>
  );
}
