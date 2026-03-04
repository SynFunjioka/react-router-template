import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import cls from "~/lib/cls";
import type { DialogProps } from "./dialog";

export interface SheetProps extends Omit<DialogProps, "title"> {
  side?: "left" | "right" | "top" | "bottom";
  title?: string;
}

const sheetVariants = cva(
  cls(
    "fixed z-50 gap-4 bg-card p-6 shadow-lg border border-border",
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
    "data-[state=closed]:duration-300 data-[state=open]:duration-300"
  ),
  {
    variants: {
      side: {
        left: cls(
          "inset-y-0 left-0 h-full w-3/4 sm:max-w-sm",
          "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left"
        ),
        right: cls(
          "inset-y-0 right-0 h-full w-3/4 sm:max-w-sm",
          "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
        ),
        top: cls(
          "inset-x-0 top-0 w-full max-h-[80vh]",
          "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top"
        ),
        bottom: cls(
          "inset-x-0 bottom-0 w-full max-h-[80vh]",
          "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom"
        ),
      },
    },
    defaultVariants: {
      side: "left",
    },
  }
);

const Sheet = ({
  open,
  onOpenChange,
  side = "left",
  title,
  description,
  children,
  footer,
}: SheetProps) => {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cls(
            "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:duration-300 data-[state=open]:duration-300"
          )}
        />
        <DialogPrimitive.Content className={sheetVariants({ side })}>
          <div className="flex flex-col space-y-2">
            {title && (
              <DialogPrimitive.Title className="text-lg font-semibold text-foreground">
                {title}
              </DialogPrimitive.Title>
            )}
            {description && (
              <DialogPrimitive.Description className="text-sm text-muted-foreground">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>

          <div className="flex-1 overflow-y-auto text-foreground">{children}</div>

          {footer && (
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-border pt-4">
              {footer}
            </div>
          )}

          <DialogPrimitive.Close
            className={cls(
              "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity",
              "hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              "disabled:pointer-events-none"
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

Sheet.displayName = "Sheet";

export { Sheet };
