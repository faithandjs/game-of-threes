import { forwardRef } from "react";
import cx from "clsx";
import { Box, MantineLoaderComponent } from "@mantine/core";

const CssLoader: MantineLoaderComponent = forwardRef(
  ({ className, ...others }, ref) => (
    <Box
      component="span"
      className={cx(className, "loader")}
      {...others}
      ref={ref}
    />
  )
);

CssLoader.displayName = "CssLoader";

export default CssLoader;
