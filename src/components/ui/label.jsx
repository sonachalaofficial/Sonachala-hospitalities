import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

const Label = React.forwardRef(
  ({ ...props }, ref) => (
    <label ref={ref} {...props} />
  ),
);
Label.displayName = "Label";

export { Label };
