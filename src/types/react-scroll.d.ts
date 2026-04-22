declare module "react-scroll" {
  import type { ComponentType, HTMLAttributes } from "react";

  export const Link: ComponentType<
    HTMLAttributes<HTMLButtonElement> & {
      to: string;
      spy?: boolean;
      smooth?: boolean;
      offset?: number;
      duration?: number;
      delay?: number;
      isDynamic?: boolean;
      onSetActive?: (to: string) => void;
      onSetInactive?: (to: string) => void;
      ignoreCancelEvents?: boolean;
      hashSpy?: boolean;
      spyThrottle?: number;
    }
  >;
}
