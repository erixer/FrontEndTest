import { UserSkeleton } from "@/components/users/UserSkeleton";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="h-10 w-64 bg-slate-200 rounded mb-8 animate-pulse"></div>
      <UserSkeleton />
    </div>
  );
}
