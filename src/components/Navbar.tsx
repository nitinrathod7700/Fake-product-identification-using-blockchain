import {
  IconCurrencyEthereum,
  IconMenu3,
  IconSearch,
} from "@tabler/icons-react";
import Link from "next/link";

const Links = [
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Features", href: "/features" },
];

export default function Navbar() {
  return (
    <>
      <div className="navbar bg-base-300 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <IconMenu3 size={20} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-300 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {Links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="btn btn-ghost">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <Link href={"/"} className="btn btn-ghost text-3xl">
            <IconCurrencyEthereum size={32} className="" />
            SatyaChain
          </Link>
        </div>
        <div className="navbar-end gap-4">
          <div className="join">
            <input type="text" className="input input-bordered" />
            <button className="btn join-item btn-primary">
              <IconSearch size={16} />{" "}
            </button>
          </div>
          <Link href="/sign-up" className="btn btn-primary">
            Sign Up
          </Link>
          <Link href="/login" className="btn btn-secondary">
            Log In
          </Link>
        </div>
      </div>
    </>
  );
}
