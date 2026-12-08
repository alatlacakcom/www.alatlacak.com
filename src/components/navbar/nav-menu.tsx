import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import type { NavigationMenuProps } from "@radix-ui/react-navigation-menu";
import { ChevronDown } from "lucide-react";
import Link from "@/shims/next-link";
import { programPages as seoPages } from "@/lib/seo-pages";
import { cn } from "@/lib/utils";

const linkClass = cn(
  navigationMenuTriggerStyle(),
  "bg-transparent data-[status=active]:bg-accent/60 data-[status=active]:text-accent-foreground",
);

const triggerClass = cn(
  navigationMenuTriggerStyle(),
  "bg-transparent data-[state=open]:bg-accent/60",
);

export const NavMenu = (props: NavigationMenuProps) => {
  const isVertical = props.orientation === "vertical";

  return (
    <NavigationMenu {...props}>
      <NavigationMenuList className="gap-1 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start">
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/" className={linkClass}>
              Beranda
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/blog" className={linkClass}>
              Blog
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/about" className={linkClass}>
              Tentang
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {isVertical ? (
          <NavigationMenuItem>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden">
                Lacak Nomor
                <ChevronDown
                  className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="mt-1 flex flex-col gap-1 border-l border-border pl-3 ml-4">
                {seoPages.map((page) => (
                  <li key={page.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={page.href}
                        className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        {page.label}
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </details>
          </NavigationMenuItem>
        ) : (
          <NavigationMenuItem>
            <NavigationMenuTrigger className={triggerClass}>
              Lacak Nomor
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[36rem] grid-cols-2 gap-1 p-3">
                {seoPages.map((page) => (
                  <li key={page.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={page.href}
                        className="block rounded-md px-3 py-2 transition-colors hover:bg-accent"
                      >
                        <div className="text-sm font-medium text-foreground">
                          {page.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {page.desc}
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
