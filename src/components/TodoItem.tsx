import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const priorityColors: Record<string, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

const priorityDot: Record<string, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-red-400',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);

  function handleEditSave(): void {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
    }
    setEditing(false);
  }

  function handleEditCancel(): void {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  return (
    <div
      className={clsx(
        'group flex items-start gap-3 p-4 rounded-xl border transition-all duration-200',
        todo.completed
          ? 'bg-slate-50 border-slate-100 opacity-70'
          : 'bg-white border-slate-100 hover:border-indigo-100 hover:shadow-sm'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-brand border-brand'
            : 'border-slate-300 hover:border-brand'
        )}
      >
        {todo.completed && <Check size={11} className="text-white" strokeWidth={3} />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEditSave}
            className="w-full text-sm text-slate-700 outline-none border-b border-brand pb-0.5 bg-transparent"
          />
        ) : (
          <p
            className={clsx(
              'text-sm leading-relaxed break-words',
              todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
            )}
          >
            {todo.text}
          </p>
        )}

        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span
            className={clsx(
              'inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium',
              priorityColors[todo.priority]
            )}
          >
            <span className={clsx('w-1.5 h-1.5 rounded-full', priorityDot[todo.priority])} />
            {todo.priority}
          </span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            {todo.category}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleEditSave}
              className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-50 transition-colors"
            >
              <Check size={14} />
            </button>
            <button
              onClick={handleEditCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-brand hover:bg-indigo-50 transition-colors"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
