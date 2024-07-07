import { PathKey, delay } from "@/utils";
import { Modal } from "@mantine/core";
import React, { useEffect } from "react";
import Shape from "../ui/ShapeContainer";
import { useElementSize, useViewportSize } from "@mantine/hooks";
import { fallingShapes } from "@/utils/animations";

const Winner = ({
  opened,
  close,
  shape,
}: ModalControl & { shape: PathKey }) => {
  const { height, width } = useViewportSize();
  const shapDet = [];
  const generator = () => {
    return Array.from({ length: 20 }, () => ({
      size: Math.floor(Math.random() * 100) + 10,
      left: Math.random() * width - 120,
    }));
  };
  const newnew = generator();
  useEffect(() => {
    const tl = fallingShapes();
    console.log(opened);
    if (opened) {
      tl.play();
      console.log("here", tl.isActive(), tl.paused());
    } else {
      console.log("else", tl.isActive());
      tl.pause();
    }
    return () => {
      tl.kill();
    };
  }, [opened]);
  return (
    <>
      <Modal
        opened={opened}
        onClose={() => {
          delay(200);
          close();
        }}
        fullScreen
        centered
        w={"100%"}
        classNames={{
          content: "!bg-transparent",
          body: `!h-full flex justify-center`,
        }}
        withCloseButton={false}
        transitionProps={{
          transition: "fade",
          duration: 200,
          timingFunction: "linear",
        }}
        overlayProps={{
          blur: 2,
        }}
      >
        <div className="w-screen h-screen relative overflow-hidden">
          {newnew.map(({ left, size }, key) => (
            <div
              className={`top-0  absolute`}
              style={{ left: left + "px" }}
              key={key}
            >
              <Shape size={size} path={shape} className="win" />
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};

export default Winner;
