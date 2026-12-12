"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { triggerNavStart } from "./TopProgressBar";

type AppLinkProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof LinkProps
> &
  LinkProps & {
    children: React.ReactNode;
  };

/**
 * Smooth React SPA Link using Next.js client-side routing (zero full-page refresh),
 * with `prefetch={false}` to avoid congesting slow mobile 4G networks and
 * instant visual feedback via the gold TopProgressBar.
 */
export function AppLink({
  href,
  onClick,
  children,
  ...rest
}: AppLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    const targetStr = typeof href === "string" ? href : href.pathname || "";
    const targetPath = targetStr.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
    const currentPath = pathname.replace(/\/+$/, "") || "/";

    if (targetPath !== currentPath) {
      triggerNavStart();
    }
  };

  return (
    <Link href={href} prefetch={false} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
