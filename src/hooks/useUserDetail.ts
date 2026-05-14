import { useQuery } from "@tanstack/react-query";
import { fetchUserById, fetchPostsByUserId, fetchTodosByUserId } from "@/lib/api";

export function useUserDetail(userId: number) {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      const [user, posts, todos] = await Promise.all([
        fetchUserById(userId),
        fetchPostsByUserId(userId),
        fetchTodosByUserId(userId),
      ]);

      return {
        user,
        posts,
        todos,
      };
    },
    enabled: !!userId,
  });
}
