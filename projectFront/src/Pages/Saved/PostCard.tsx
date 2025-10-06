import type { PostPreview } from "@/Types/Bookmarks";
import { Card, CardContent } from "@/Components/ui/card";
import { ModalPost } from "@/Components/Posts/ModalPost";
function PostCard({ post }: { post: PostPreview }) {
  return (
    <Card className="sm:px-0 sm:py-0 w-full aspect-square sm:gap-0 border-0 shadow-none">
      <CardContent className="w-full h-full sm:px-0 sm:py-0 aspect-square outline-none border-none">
        <ModalPost photoLink={post.firstImage} postId={post.id} />
      </CardContent>
    </Card>
  );
}

export default PostCard;
