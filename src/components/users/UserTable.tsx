"use client";

import { UserWithStats } from "@/types/user";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Briefcase } from "lucide-react";

interface UserTableProps {
  users: UserWithStats[];
}

export function UserTable({ users }: UserTableProps) {
  return (
    <div className="hidden md:block overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left text-sm text-slate-500">
        <thead className="bg-slate-50 text-xs uppercase text-slate-700 font-semibold">
          <tr>
            <th className="px-6 py-4">User</th>
            <th className="px-6 py-4">Contact</th>
            <th className="px-6 py-4">Activity</th>
            <th className="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {users.map((user) => (
            <tr
              key={user.id}
              className="group hover:bg-slate-50 transition-colors"
            >
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">
                    {user.name}
                  </span>
                  <span className="text-xs text-slate-400">
                    @{user.username}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-3 w-3" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <MapPin className="h-3 w-3" />
                    <span>{user.address.city}</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    {user.totalPosts} Posts
                  </Badge>
                  <Badge variant="success">
                    {user.completedTodos} Done
                  </Badge>
                  <Badge variant="destructive">
                    {user.pendingTodos} Pending
                  </Badge>
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <Link
                  href={`/users/${user.id}`}
                  className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Details
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
