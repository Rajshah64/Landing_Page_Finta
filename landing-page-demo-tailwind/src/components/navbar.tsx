import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Navbar = () => {
  const links = [
    {
      title: "Guide",
      href: "#",
    },
    {
      title: "Pricing",
      href: "#",
    },
    {
      title: "Login",
      href: "#",
    },
  ];
  return (
    <div className="flex items-center justify-between py-3.5 pl-2 sm:px-4 sm:py-3 md:px-0">
      <Link href="/">
        <Image
          draggable={false}
          loading="lazy"
          src="/logo.svg"
          alt="Logo"
          width={100}
          height={100}
        />
      </Link>
      <div className="flex items-center gap-6">
        {links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="text-neutral-800 font-medium hover:text-neutral-600 transition duration-200"
          >
            {link.title}
          </Link>
        ))}
      </div>
      {/*anything in [] in tailwind is called arbitrary value. We can use any color code or value inside it */}
      <button className="bg-[#2579F4] px-4 py-2 text-center rounded-lg
        text-white font-medium hover:bg-[#184cb5] text-shadow-md tracking-wide transition duration-200 ease-in-out ">
        Start free trial
      </button>
    </div>
  );
};
