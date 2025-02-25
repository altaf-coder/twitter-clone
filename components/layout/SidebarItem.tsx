import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { IconType } from "react-icons";
import useLoginModel from "@/hooks/useLoginModel";
import usercurrentUser from "@/hooks/useCurrentUser";
import { BsDot } from "react-icons/bs";

interface SidebarItemProps {
  label: string;
  href: string;
  icon: IconType;
  onClick?: () => void;
  auth?: boolean;
  alert?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  href,
  icon: Icon,
  onClick,
  auth,
  alert,
}) => {
  const loginModel = useLoginModel();
  const { data: currentUser } = usercurrentUser();
  const router = useRouter();
  const handleClick = useCallback(() => {
    if (onClick) return onClick();
    if (auth && !currentUser) return loginModel.oonOpen();
    else {
      router.push(href);
    }
  }, [router, href, onClick, currentUser, auth, loginModel]);
  return (
    <div onClick={handleClick} className="flex flex-row items-center">
      <div className="relative rounded-full h-14 w-14 flex items-center justify-center p-4 hover:bg-slate-300 hover:bg-opacity-10 cursor-pointer lg:hidden">
        <Icon size={28} color="white" />
        {alert ? (
          <BsDot className="text-sky-500 absolute -top-4 left-0" size={70} />
        ) : null}
      </div>
      <div className="relative rounded-full flex flex-row items-center p-4 hover:bg-slate-300 hover:bg-opacity-10 cursor-pointer hidden lg:flex gap-4">
        <Icon size={24} color="white" />
        <p className="hidden lg:block text-white text-xl">{label}</p>
        {alert ? (
          <BsDot className="text-sky-500 absolute -top-4 left-0" size={70} />
        ) : null}
      </div>
    </div>
  );
};

export default SidebarItem;
