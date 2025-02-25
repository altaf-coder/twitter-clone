"use client";
import usercurrentUser from "@/hooks/useCurrentUser";
import useLoginModel from "@/hooks/useLoginModel";
import { formatDistanceToNowStrict } from "date-fns";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import Avatar from "../Avatar";
import { AiFillHeart, AiOutlineHeart, AiOutlineMessage } from "react-icons/ai";
import useLike from "@/hooks/useLike";

interface PostItemsProps {
  data: Record<string, any>;
  userId?: string;
}

const PostItems: React.FC<PostItemsProps> = ({ data, userId }) => {
  const router = useRouter();
  const loginModel = useLoginModel();
  const { data: currentUser } = usercurrentUser();
  const { hasLiked, toogleLike } = useLike({
    postId: data.id,
    userId,
  });
  const goToUser = useCallback(
    (event: any) => {
      event.stopPropagation();
      router.push(`/users/${data.user.id}`);
    },
    [data, data.user.id]
  );
  const goToPosts = useCallback(() => {
    router.push(`/posts/${data.id}`);
  }, [router, data.id]);
  const onLike = useCallback(
    (evnet: any) => {
      evnet.stopPropagation();
      if (!currentUser) {
        return loginModel.oonOpen;
      }
      toogleLike();
    },
    [loginModel, currentUser, toogleLike]
  );
  const createdAt = useMemo(() => {
    if (!data?.createdAt) {
      return null;
    }
    return formatDistanceToNowStrict(new Date(data.createdAt));
  }, [data?.createdAt]);
  return (
    <div
      onClick={goToPosts}
      className="border-b-[1px] border-neutral-900 p-5 cursor-pointer transition hover:bg-neutral-900"
    >
      <div className="flex flex-row items-start gap-3">
        <Avatar userId={data.user.id} />
        <div>
          <div className="flex flex-row items-center gap-2">
            <p
              onClick={goToUser}
              className="text-white font-semibold hover:underline cursor-pointer"
            >
              {data.user.name}
            </p>
            <span
              onClick={goToUser}
              className="text-neutral-500 cursor-pointer hover:underline hidden md:block"
            >
              {data.user.username}
            </span>
            <span className="text-neutral-500 text-sm">{createdAt}</span>
          </div>
          <div className="text-white mt-1">{data.body}</div>
          <div className="flex flex-row items-center mt-3 gap-10">
            <div className="flex flex-row items-center text-neutral-500 gap-2 cursor-pointer transition hover:text-sky-500">
              <AiOutlineMessage size={20} />
              <p>{data.comments?.length || 0}</p>
            </div>
            <div
              onClick={onLike}
              className="flex flex-row items-center text-neutral-500 gap-2 cursor-pointer transition hover:text-red-500"
            >
              {hasLiked ? (
                <AiFillHeart color="red" />
              ) : (
                <AiOutlineHeart size={20} />
              )}
              <p>{data.likedIds?.length || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostItems;
