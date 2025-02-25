"use client";
import usecurrentUser from "@/hooks/useCurrentUser";
import useNotifications from "@/hooks/useNotifications";
import React, { useEffect } from "react";
import { BsTwitch, BsTwitter } from "react-icons/bs";

const NotificationsFeed = () => {
  const { data: currentUser, mutate: mutateCurrentUser } = usecurrentUser();
  const { data: useFetchedNotifications = [] } = useNotifications(
    currentUser?.id
  );
  useEffect(() => {
    mutateCurrentUser();
  }, [mutateCurrentUser]);
  if (useFetchedNotifications.length === 0) {
    return (
      <div className="text-neutral-800 text-center p-6 text-xl">
        No Notifications
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      {useFetchedNotifications.map((notification: Record<string, any>) => (
        <div
          key={notification.id}
          className="flex flex-row items-center p-6 gap-4 border-b-[1px] border-neutral-800"
        >
          <BsTwitter color="white" size={32} />
          <p className="text-white">{notification.body}</p>
        </div>
      ))}
    </div>
  );
};

export default NotificationsFeed;
