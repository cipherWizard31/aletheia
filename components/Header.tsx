import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <div className="w-full flex justify-center py-3">
      <NavigationMenu className="">
        <NavigationMenuList className="flex justify-center space-x-6">
          <NavigationMenuItem>
            <NavigationMenuLink href="/">Home</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#">About</NavigationMenuLink>
          </NavigationMenuItem>
          <Link href="/verses" ><NavigationMenuItem><Button>Verse Index</Button></NavigationMenuItem></Link>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export default Header;
