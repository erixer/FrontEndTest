"use client";

import { useState, useMemo } from "react";
import { useUsers } from "@/hooks/useUsers";
import { UserTable } from "@/components/users/UserTable";
import { UserCard } from "@/components/users/UserCard";
import { UserFilters } from "@/components/users/UserFilters";
import { UserSkeleton } from "@/components/users/UserSkeleton";
import { EmptyState } from "@/components/users/EmptyState";
import { UserWithStats } from "@/types/user";

export default function UsersPage() {
  const { data: users, isLoading, isError } = useUsers();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const filteredAndSortedUsers = useMemo(() => {
    if (!users) return [];

    const result = users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "pending") {
        return b.pendingTodos - a.pendingTodos;
      } else if (sortBy === "completed") {
        return b.completedTodos - a.completedTodos;
      }
      return 0;
    });

    return result;
  }, [users, search, sortBy]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          User Operations
        </h1>
        <UserSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-red-800 font-bold mb-2">Error Loading Data</h2>
          <p className="text-red-600">
            There was a problem fetching the user list. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col mb-8">
        <h1 className="text-3xl font-bold text-slate-900">User Operations</h1>
        <p className="text-slate-500 mt-2">
          Monitor and manage user activities across the platform.
        </p>
      </div>

      <UserFilters
        search={search}
        onSearchChange={setSearch}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {filteredAndSortedUsers.length > 0 ? (
        <>
          <UserTable users={filteredAndSortedUsers} />
          <div className="md:hidden">
            {filteredAndSortedUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
