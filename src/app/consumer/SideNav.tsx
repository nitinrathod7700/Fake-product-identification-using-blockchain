import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import {
  IconCurrencyEthereum,
  IconLogout,
  IconMenu4,
} from "@tabler/icons-react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { SIDENAV_ITEMS } from "../consumer/constant";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const handleLogout = async () => {
    toast.promise(axios.get("/api/auth/logout"), {
      loading: "Logging out...",
      success: () => {
        router.push("/");
        return "Logged out successfully";
      },
      error: "Error logging out",
    });
  };
  if (!user) return <Loading className="min-h-[calc(100vh-4rem)]" />;
  return (
    <div className="drawer">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-300 w-full lg:px-10">
          <div className="flex-none lg:hidden">
            <IconMenu4 className="btn btn-square btn-ghost" />
          </div>
          <div className="mx-2 flex-1 px-2">
            <Link
              href={`/${user.role}/dashboard`}
              className="btn btn-ghost text-3xl"
            >
              <IconCurrencyEthereum size={32} className="" />
              SatyaChain
            </Link>
          </div>
          <div className="hidden flex-none lg:block">
            <ul className="menu menu-horizontal flex items-center space-x-4">
              <div className="dropdown dropdown-left cursor-pointer bg-transparent">
                <Image
                  src={user.profileImage!}
                  alt="Avatar"
                  className="rounded-full"
                  width={40}
                  height={40}
                  tabIndex={0}
                  role="button"
                />
                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-100 rounded-box z-[1] w-72 p-2 shadow"
                >
                  {/* User Initial */}
                  <div className="flex items-center justify-center mb-2">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary text-base-conten rounded-full text-xl font-bold">
                      {user.name[0].toUpperCase()}
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <span className="text-lg font-semibold text-base-content">
                      {user.name}
                    </span>
                  </div>
                  <hr className="my-2 border-base-content" />
                  <div className="flex flex-col">
                    {SIDENAV_ITEMS.map((item) => (
                      <Link
                        key={item.title}
                        className="text-left px-4 py-2 text-base-content hover:bg-base-200 transition duration-200 flex items-center gap-2"
                        href={item.path}
                      >
                        {item.icon}
                        {item.title}
                      </Link>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="btn btn-error btn-sm mt-2 flex items-center gap-2 justify-center"
                    >
                      <IconLogout size={16} />
                      Logout
                    </button>
                  </div>
                </ul>
              </div>
            </ul>
          </div>
        </div>
        {/* Page content here */}
        <div className="p-6">{children}</div>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          {/* Sidebar content here */}
          <li>
            <a>Sidebar Item 1</a>
          </li>
          <li>
            <a>Sidebar Item 2</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
