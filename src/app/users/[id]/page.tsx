"use client";

import { useUserDetail } from "@/hooks/useUserDetail";
import { UserPosts } from "@/components/users/UserPosts";
import { UserTodos } from "@/components/users/UserTodos";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Building2, 
  User as UserIcon 
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function UserDetailPage() {
  const params = useParams();
  const userId = Number(params.id);
  const { data, isLoading, isError } = useUserDetail(userId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="h-10 w-32 bg-slate-200 rounded mb-8"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="h-64 bg-slate-200 rounded-lg"></div>
          </div>
          <div className="lg:col-span-2 space-y-8">
            <div className="h-96 bg-slate-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">User Not Found</h2>
        <p className="text-slate-600 mb-8">
          The user you are looking for does not exist or there was an error fetching the data.
        </p>
        <Link href="/users">
          <Button>Back to Users</Button>
        </Link>
      </div>
    );
  }

  const { user, posts, todos } = data;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/users" className="inline-block mb-8">
        <Button variant="ghost" className="gap-2 -ml-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar: Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="overflow-hidden">
            <div className="h-24 bg-blue-600"></div>
            <CardContent className="px-6 pb-6 -mt-12">
              <div className="flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full bg-white p-1 shadow-lg mb-4">
                  <div className="h-full w-full rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <UserIcon size={48} />
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
                <p className="text-slate-500">@{user.username}</p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email</p>
                    <p className="text-slate-700 font-medium">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Phone</p>
                    <p className="text-slate-700 font-medium">{user.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Website</p>
                    <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">
                      {user.website}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Company</h3>
                </div>
                <p className="text-lg font-bold text-slate-800">{user.company.name}</p>
                <p className="text-sm text-slate-500 italic mt-1">&quot;{user.company.catchPhrase}&quot;</p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Location</h3>
                </div>
                <p className="text-slate-700">
                  {user.address.suite}, {user.address.street}<br />
                  {user.address.city}, {user.address.zipcode}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content: Posts & Todos */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <UserTodos todos={todos} />
          </section>
          
          <section>
            <UserPosts posts={posts} />
          </section>
        </div>
      </div>
    </div>
  );
}
