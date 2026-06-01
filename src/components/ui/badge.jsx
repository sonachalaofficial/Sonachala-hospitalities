import * as React from "react";

const Badge = React.forwardRef(
  ({ ...props }, ref) => (
    <div ref={ref} {...props} />
  ),
);
Badge.displayName = "Badge";

export { Badge };
