import { Post } from "@/types/post";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { FileText } from "lucide-react";

interface UserPostsProps {
  posts: Post[];
}

export function UserPosts({ posts }: UserPostsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-bold text-slate-900">Recent Posts</h2>
      </div>
      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.id} className="hover:border-blue-200 transition-colors">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-lg text-slate-900 capitalize leading-tight">
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-slate-600 text-sm leading-relaxed">
              {post.body}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
