import { PathKey } from "@/utils";
import { Modal } from "@mantine/core";
import React, { useMemo } from "react";
import Shape from "../ui/ShapeContainer";

const SHAPES = 20;

const Winner = ({
  opened,
  close,
  shape,
}: ModalControl & { shape: PathKey }) => {
  // new random rain for every win, stable between re-renders
  const drops = useMemo(() => {
    if (!opened || typeof window === "undefined") return [];
    const width = window.innerWidth;
    return Array.from({ length: SHAPES }, () => {
      const size = Math.floor(Math.random() * 90) + 20;
      return {
        size,
        left: Math.random() * Math.max(width - size, 0),
        // staggered so it keeps raining for the ~4.5s the overlay is shown
        delay: Math.random() * 2.5,
        duration: 1.4 + Math.random() * 0.6,
        spin: Math.round(Math.random() * 360 - 180),
      };
    });
  }, [opened]);

  return (
    <Modal
      opened={opened}
      onClose={close}
      fullScreen
      centered
      w={"100%"}
      classNames={{
        content: "!bg-transparent",
        body: `!h-full !p-0 flex justify-center`,
      }}
      withCloseButton={false}
      transitionProps={{
        transition: "fade",
        duration: 200,
        timingFunction: "linear",
      }}
      overlayProps={{ blur: 2 }}
    >
      <div
        className="w-screen h-screen relative overflow-hidden"
        onClick={close}
      >
        {drops.map(({ left, size, delay, duration, spin }, key) => (
          <div
            key={key}
            className="falling-shape absolute top-0"
            style={
              {
                left,
                "--delay": `${delay}s`,
                "--duration": `${duration}s`,
                "--spin": `${spin}deg`,
              } as React.CSSProperties
            }
          >
            <Shape size={size} path={shape} />
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default Winner;
