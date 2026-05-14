"use client";

import { UserWithStats } from "@/types/user";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import Link from "next/link";
import { ChevronRight, Mail, MapPin } from "lucide-react";

interface UserCardProps {
  user: UserWithStats;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="md:hidden mb-4">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-bold text-slate-900">{user.name}</h3>
            <p className="text-xs text-slate-500">@{user.username}</p>
          </div>
          <Link
            href={`/users/${user.id}`}
            className="p-2 bg-slate-100 rounded-full text-slate-600"
          >
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Mail className="h-4 w-4" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <MapPin className="h-4 w-4" />
            <span>{user.address.city}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            {user.totalPosts} Posts
          </Badge>
          <Badge variant="success">{user.completedTodos} Done</Badge>
          <Badge variant="destructive">{user.pendingTodos} Pending</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
