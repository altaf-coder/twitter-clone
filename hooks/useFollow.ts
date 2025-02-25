import { useCallback, useMemo } from "react";
import usercurrentUser from "./useCurrentUser";
import useLoginModel from "./useLoginModel";
import useUser from "./useUser";
import axios from "axios";
import toast from "react-hot-toast";

const useFollow = (userId: string) => {
  const { data: currentUser, mutate: mutateCurrentUser } = usercurrentUser();
  const { mutate: mutateFetchedUser } = useUser(userId);
  const loginModel = useLoginModel();
  const isFollowing = useMemo(() => {
    const list = currentUser?.followingIds || [];
    return list.includes(userId);
  }, [userId, currentUser?.followingIds]);
  const toogleFollow = useCallback(async () => {
    if (!currentUser) {
      return loginModel.oonOpen();
    }
    try {
      let request;
      if (isFollowing) {
        request = () => axios.delete("/api/follow", { data: { userId } });
      } else {
        request = () => axios.post("/api/follow", { userId });
      }
      await request();
      mutateCurrentUser();
      mutateFetchedUser();
      toast.success("Success");
    } catch (error) {
      toast.error("Something went wrong");
    }
  }, [
    currentUser,
    loginModel,
    isFollowing,
    userId,
    mutateCurrentUser,
    mutateFetchedUser,
  ]);
  return {
    isFollowing,
    toogleFollow,
  };
};
export default useFollow;
