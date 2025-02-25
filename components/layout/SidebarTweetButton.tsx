"use client";
import useLoginModel from "@/hooks/useLoginModel";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { FaFeather } from "react-icons/fa";

const SidebarTweetButton = () => {
  const router = useRouter();
  const { oonOpen } = useLoginModel();
  const OnClick = useCallback(() => {
    oonOpen();
  }, [oonOpen]);
  return (
    <div onClick={OnClick}>
      <div className="mt-6 lg:hidden rounded-full h-14 w-14 flex items-center justify-center bg-sky-500 hover:bg-opacity-80 transition">
        <FaFeather size={20} color="white" />
      </div>
      <div className="mt-6 hidden lg:block px-4 py-2 rounded-full bg-sky-500 hover:bg-opacity-90 cursor-pointer transition">
        <p className=" hidden lg:block text-center font-semibold text-white text-[15px]">
          Tweet
        </p>
      </div>
    </div>
  );
};

export default SidebarTweetButton;
