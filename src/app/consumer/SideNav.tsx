import {
  IconBasket,
  IconCurrencyEthereum,
  IconLogout,
  IconMenu4,
} from "@tabler/icons-react";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { SIDENAV_ITEMS } from "../consumer/constant";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { items } = useCart();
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
              href={`/consumer/dashboard`}
              className="btn btn-ghost text-3xl"
            >
              <IconCurrencyEthereum size={32} className="" />
              SatyaChain
            </Link>
          </div>
          <div className="hidden flex-none lg:flex lg:items-center lg:space-x-4">
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle"
              >
                <div className="indicator">
                  <IconBasket size={30} />
                  <span className="badge badge-sm indicator-item">
                    {items.length}
                  </span>
                </div>
              </div>
              <div
                tabIndex={0}
                className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
              >
                {items.length === 0 ? (
                  <div className="card-body">
                    <span className="font-bold text-lg">0 Items</span>
                    <span className="text-info">Cart is empty</span>
                  </div>
                ) : (
                  <div className="card-body">
                    <span className="font-bold text-lg">
                      {items.length} Item{items.length > 1 ? "s" : ""}
                    </span>
                    <span className="text-info">
                      Subtotal: ₹{" "}
                      {items.reduce(
                        (acc, item) => acc + item.price * (item.quantity || 1),
                        0
                      )}
                    </span>
                    <div className="card-actions">
                      <Link
                        href="/consumer/cart"
                        className="btn btn-primary btn-block"
                      >
                        View Cart
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <ul className="menu menu-horizontal flex items-center space-x-4">
              <div className="dropdown dropdown-left cursor-pointer bg-transparent">
                <img
                  src={user.profileImage!}
                  alt="Avatar"
                  className="rounded-full h-12 w-12 object-cover border border-primary"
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
    </div>
  );
}
