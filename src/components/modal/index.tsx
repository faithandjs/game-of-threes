import React from "react";
import { Modal, ScrollArea } from "@mantine/core";
import { delay } from "@/utils";
import { Shape } from "@/components";

const CustomModal = ({
  children,
  close,
  opened,
  wait,
  showMenu,
  title,
  center = true,
}: Kids &
  ModalControl & {
    wait?: number;
    center?: boolean;
    title: string | React.ReactNode;
    showMenu?: {
      show: boolean;
      switch: () => void;
    };
  }) => {
  return (
    <Modal
      opened={opened}
      onClose={() => {
        delay(wait ?? 200);
        close();
      }}
      fullScreen
      centered
      w={"100%"}
      scrollAreaComponent={!center ? ScrollArea.Autosize : undefined}
      classNames={{
        content: "!bg-transparent",
        body: `!h-full flex justify-center ${center && "items-center"}`,
        overlay: "!bg-overlay",
      }}
      withCloseButton={false}
      transitionProps={{
        transition: "fade",
        duration: 200,
        timingFunction: "linear",
      }}
      overlayProps={{
        // backgroundOpacity: 0.15,
        blur: 5,
        // bg: "",
      }}
    >
      <button
        onClick={close}
        className={`absolute top-11 sm:top-14 sm:right-6 right-3 transition-all duration-75 p-2 ${
          opened ? "opacity-100 rotate-0" : "opacity-0 -rotate-45"
        }`}
      >
        <Shape size={15} path={"close"} color="red" />
      </button>
      {showMenu?.show && (
        <button
          onClick={showMenu.switch}
          className={`absolute bottom-2 sm:bottom-10 sm:right-6 right-3 transition-all duration-75 p-2 ${
            !opened ? "opacity-0 rotate-0" : "opacity-100 rotate-45 "
          }`}
        >
          <Shape size={15} path={"close"} />
        </button>
      )}

      <div className="pt-[4vh]">{children}</div>
    </Modal>
  );
};

export default CustomModal;
