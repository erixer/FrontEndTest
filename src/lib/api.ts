import { User } from "@/types/user";
import { Post } from "@/types/post";
import { Todo } from "@/types/todo";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
}

export async function fetchUserById(id: number): Promise<User> {
  const response = await fetch(`${BASE_URL}/users/${id}`);
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
}

export async function fetchPosts(): Promise<Post[]> {
  const response = await fetch(`${BASE_URL}/posts`);
  if (!response.ok) throw new Error("Failed to fetch posts");
  return response.json();
}

export async function fetchPostsByUserId(userId: number): Promise<Post[]> {
  const response = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  if (!response.ok) throw new Error("Failed to fetch posts");
  return response.json();
}

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(`${BASE_URL}/todos`);
  if (!response.ok) throw new Error("Failed to fetch todos");
  return response.json();
}

export async function fetchTodosByUserId(userId: number): Promise<Todo[]> {
  const response = await fetch(`${BASE_URL}/todos?userId=${userId}`);
  if (!response.ok) throw new Error("Failed to fetch todos");
  return response.json();
}
