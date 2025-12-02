"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { characters } from "@/lib/data";

const breadcrumbNameMap: { [key: string]: string } = {
  dashboard: "Dashboard",
  characters: "Characters",
  builds: "My Builds",
  create: "Create",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter((segment) => segment);

  if (pathSegments.length === 0) {
    return null;
  }

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");
    let label: string | undefined = breadcrumbNameMap[segment];

    if (
      pathSegments[index - 1] === "characters" &&
      !breadcrumbNameMap[segment]
    ) {
      const character = characters.find((c) => c.slug === segment);
      label = character ? character.name : segment;
    }
    
    if (pathSegments[index-1] === 'builds' && segment !== 'create') {
        label = 'Edit'
    }

    const isLast = index === pathSegments.length - 1;

    return (
      <React.Fragment key={href}>
        <li>
          <div className="flex items-center">
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Link
              href={href}
              className={`ml-2 text-sm font-medium ${
                isLast
                  ? "text-foreground pointer-events-none"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label || segment}
            </Link>
          </div>
        </li>
      </React.Fragment>
    );
  });

  return (
    <nav className="hidden md:flex" aria-label="Breadcrumb">
      <ol role="list" className="flex items-center space-x-2">
        <li>
          <Link
            href="/dashboard"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Home
          </Link>
        </li>
        {breadcrumbs}
      </ol>
    </nav>
  );
}
