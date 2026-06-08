import { useState } from 'react';
import { Plus, Tag, Flag } from 'lucide-react';
import clsx from 'clsx';
import { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-500' },
  { value: 'medium', label: 'Medium', color: 'text-amber-500' },
  { value: 'high', label: 'High', color: 'text-red-500' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<string>('');
  const [expanded, setExpanded] = useState<boolean>(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category);
    setText('');
    setCategory('');
    setPriority('medium');
    setExpanded(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6"
    >
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="flex-shrink-0 w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white hover:bg-brand-dark transition-colors"
        >
          <Plus size={18} />
        </button>
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task..."
          className="flex-1 text-slate-700 placeholder-slate-400 outline-none text-base bg-transparent"
        />
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2">
            <Flag size={14} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Priority:</span>
            <div className="flex gap-1">
              {priorityOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriority(opt.value)}
                  className={clsx(
                    'px-2.5 py-1 rounded-full text-xs font-medium border transition-all',
                    priority === opt.value
                      ? 'border-brand bg-indigo-50 text-brand'
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Tag size={14} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Category:</span>
            <input
              type="text"
              value={category}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCategory(e.target.value)}
              placeholder="e.g. Work, Personal"
              className="text-xs border border-slate-200 rounded-lg px-2.5 py-1 outline-none focus:border-brand text-slate-700 placeholder-slate-400"
            />
          </div>

          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="ml-auto text-xs text-slate-400 hover:text-slate-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </form>
  );
}
