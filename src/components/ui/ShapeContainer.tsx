import { paths } from "@/utils";
import React from "react";

function Shape(props: {
  path: keyof typeof paths;
  color?: string;
  size?: number;
  className?: string;
}) {
  const path = paths[props.path];
  const color = props.color ?? path[1];
  const size = props.size ?? 25;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={props.className ?? ""}
    >
      <path d={path[0]} fill={color} />
    </svg>
  );
}

export default Shape;
