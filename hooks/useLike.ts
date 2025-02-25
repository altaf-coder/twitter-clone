import { useCallback, useMemo } from "react";
import usercurrentUser from "./useCurrentUser";
import useLoginModel from "./useLoginModel";
import usePost from "./usePost";
import usePosts from "./usePosts";
import axios from "axios";
import toast from "react-hot-toast";

const useLike = ({ userId, postId }: { userId: string; postId: string }) => {
  const { data: currentUser } = usercurrentUser();
  const { data: fetchPost, mutate: mutateFetchedPost } = usePost(postId);
  const { mutate: mutateFetchedPosts } = usePosts(userId);
  const loginModel = useLoginModel();
  const hasLiked = useMemo(() => {
    const list = fetchPost?.likedIds || [];
    return list.includes(currentUser?.id);
  }, [currentUser?.id, fetchPost?.likedIds]);
  const toogleLike = useCallback(async () => {
    if (!currentUser) {
      return loginModel.oonOpen();
    }
    try {
      let request;
      if (hasLiked) {
        request = () => axios.delete("/api/like", { data: { postId } });
      } else {
        request = () => axios.post("/api/like", { postId });
      }
      await request();
      mutateFetchedPost();
      mutateFetchedPosts();
      toast.success("Success");
    } catch (error) {
      toast.error("Something went wrong");
    }
  }, [
    hasLiked,
    currentUser,
    loginModel,
    mutateFetchedPost,
    mutateFetchedPosts,
    postId,
  ]);
  return {
    hasLiked,
    toogleLike,
  };
};
export default useLike;
