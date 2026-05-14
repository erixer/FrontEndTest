import { Todo } from "@/types/todo";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Circle } from "lucide-react";

interface UserTodosProps {
  todos: Todo[];
}

export function UserTodos({ todos }: UserTodosProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 className="h-5 w-5 text-green-600" />
        <h2 className="text-xl font-bold text-slate-900">Task List</h2>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <ul className="divide-y divide-slate-100">
          {todos.map((todo) => (
            <li key={todo.id} className="p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors">
              {todo.completed ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-slate-300 mt-0.5 shrink-0" />
              )}
              <div className="flex-1">
                <p className={`text-sm capitalize ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                  {todo.title}
                </p>
              </div>
              <Badge variant={todo.completed ? "success" : "destructive"} className="shrink-0">
                {todo.completed ? "Done" : "Pending"}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
