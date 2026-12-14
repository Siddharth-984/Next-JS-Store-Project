"use client";

import { SignOutButton } from "@clerk/nextjs";
import { toast } from "../ui/toast";
import Link from "next/link";

const SignOutLink = () => {
  const handleLogout = () => {
    toast.add({
      type: "info",
      description: "Logout Successfull !",
    });
  };

  return (
    <SignOutButton>
      <Link href="/" className="w-full text-left" onClick={handleLogout}>Logout</Link>
    </SignOutButton>
  );
};

export default SignOutLink;
