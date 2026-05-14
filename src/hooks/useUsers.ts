import { useQuery } from "@tanstack/react-query";
import { fetchUsers, fetchPosts, fetchTodos } from "@/lib/api";
import { UserWithStats } from "@/types/user";

export function useUsers() {
  return useQuery({
    queryKey: ["users-with-stats"],
    queryFn: async () => {
      const [users, posts, todos] = await Promise.all([
        fetchUsers(),
        fetchPosts(),
        fetchTodos(),
      ]);

      return users.map((user): UserWithStats => {
        const userPosts = posts.filter((p) => p.userId === user.id);
        const userTodos = todos.filter((t) => t.userId === user.id);

        return {
          ...user,
          totalPosts: userPosts.length,
          completedTodos: userTodos.filter((t) => t.completed).length,
          pendingTodos: userTodos.filter((t) => !t.completed).length,
        };
      });
    },
  });
}
