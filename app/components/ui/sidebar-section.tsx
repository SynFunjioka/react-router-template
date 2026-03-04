import * as React from "react";
import cls from "~/lib/cls";

export interface SidebarSectionProps {
  label?: string;
  children: React.ReactNode;
}

const SidebarSection = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ label, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cls("space-y-1")} {...props}>
        {label && (
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
        )}
        <div className="space-y-1">{children}</div>
      </div>
    );
  }
);

SidebarSection.displayName = "SidebarSection";

export { SidebarSection };
