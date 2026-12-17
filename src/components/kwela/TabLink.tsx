import { getRouteApi, Link } from "@tanstack/react-router";
import type { MouseEventHandler, ReactNode } from "react";
import { resolveInvestorTab, stage as configuredStage } from "@/config/offer";

/** All section shortcuts select the matching panel, never a scrolling anchor. */
export function TabLink({
  href,
  children,
  ...props
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const search = getRouteApi("/").useSearch();
  const tab = resolveInvestorTab(href.replace(/^#/, ""), search.stage ?? configuredStage);
  return (
    <Link to="/" search={(prev) => ({ ...prev, tab })} hash="" resetScroll={false} {...props}>
      {children}
    </Link>
  );
}
