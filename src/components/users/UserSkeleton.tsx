"use client";

export function UserSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-10 bg-slate-200 rounded-md w-full mb-6 max-w-sm"></div>
      <div className="hidden md:block overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="h-12 bg-slate-50 border-b border-slate-200"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 border-b border-slate-100 flex items-center px-6">
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 rounded w-1/4"></div>
              <div className="h-3 bg-slate-100 rounded w-1/6"></div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 rounded w-1/3"></div>
              <div className="h-3 bg-slate-100 rounded w-1/4"></div>
            </div>
            <div className="flex-1 flex gap-2">
              <div className="h-6 bg-slate-200 rounded-full w-16"></div>
              <div className="h-6 bg-slate-200 rounded-full w-16"></div>
            </div>
          </div>
        ))}
      </div>
      <div className="md:hidden space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-40 bg-white rounded-lg border border-slate-200 p-4 space-y-3">
             <div className="flex justify-between">
                <div className="h-5 bg-slate-200 rounded w-1/2"></div>
                <div className="h-8 w-8 bg-slate-100 rounded-full"></div>
             </div>
             <div className="h-4 bg-slate-100 rounded w-2/3"></div>
             <div className="h-4 bg-slate-100 rounded w-1/3"></div>
             <div className="flex gap-2 pt-2">
                <div className="h-6 bg-slate-100 rounded-full w-20"></div>
                <div className="h-6 bg-slate-100 rounded-full w-20"></div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
