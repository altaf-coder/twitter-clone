import userUser from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import Image from "next/image";

interface AvatarProps {
  userId: string;
  isLarge?: boolean;
  hasBorder?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ userId, isLarge, hasBorder }) => {
  const router = useRouter();
  const { data: fetchUser } = userUser(userId);

  const onClick = useCallback(
    (event: any) => {
      event.stopPropagation();
      const url = `/users/${userId}`;
      router.push(url);
    },
    [router, userId]
  );

  return (
    <div
      className={`relative ${hasBorder ? "border-4 border-black" : ""} ${
        isLarge ? "min-w-[128px] min-h-[128px]" : "min-w-[48px] min-h-[48px]"
      } rounded-full hover:opacity-90 transition cursor-pointer`}
    >
      <Image
        src={fetchUser?.profileImage ?? "/images/vercel.svg"}
        alt="User Avatar"
        fill
        className="rounded-full object-cover"
        onClick={onClick}
      />
    </div>
  );
};

export default Avatar;
