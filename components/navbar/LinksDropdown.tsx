import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  // DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LuAlignLeft } from "react-icons/lu";
import Link from "next/link";
import { Button } from "../ui/button";
import { links } from "@/utils/links";
import UserIcon from "./UserIcon";
import { Suspense } from "react";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";

function LinksDropdown() {
  return (
    <Suspense>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
            >
              <LuAlignLeft className="w-6 h-6" />
              <UserIcon />
            </Button>
          }
        />
        <DropdownMenuContent className="w-40" align="start" sideOffset={10}>
          <Show when="signed-out">
            <DropdownMenuItem>
              <SignInButton mode="modal">
                <button className="w-full text-left">Login</button>
              </SignInButton>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <SignUpButton mode="modal">
                <button className="w-full text-left">Register</button>
              </SignUpButton>
            </DropdownMenuItem>
          </Show>
          <Show when="signed-in">
            {links.map((link) => {
              return (
                <DropdownMenuItem key={link.href}>
                  <Link href={link.href} className="capitalize w-full">
                    {link.label}
                  </Link>
                </DropdownMenuItem>
              );
            })}
          </Show>
        </DropdownMenuContent>
      </DropdownMenu>
    </Suspense>
  );
}
export default LinksDropdown;
