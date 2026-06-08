import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import EmptyState from '@/components/EmptyState';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    filteredTodos,
    filter,
    setFilter,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    categories,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  const hasFilter = filter !== 'all' || search !== '' || categoryFilter !== 'all';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-slate-100 py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center shadow-md">
            <CheckSquare size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 leading-tight">My Tasks</h1>
            <p className="text-slate-400 text-sm">
              {activeCount === 0
                ? 'All done! 🎉'
                : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
            </p>
          </div>
        </div>

        {/* Add form */}
        <AddTodoForm onAdd={addTodo} />

        {/* Filters */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          categories={categories}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />

        {/* List */}
        <div className="space-y-2">
          {filteredTodos.length === 0 ? (
            <EmptyState hasFilter={hasFilter} />
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-10">
          Tasks are saved in your browser automatically.
        </p>
      </div>
    </div>
  );
}
