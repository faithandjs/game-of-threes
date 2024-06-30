import { IconCheck } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";

export const notif = ({}: { message?: string }) => {
  const waiting = () => {
    const id = notifications.show({
      loading: true,
      title: "Loading your data",
      message: "Data will be loaded in 3 seconds, you cannot close this yet",
      autoClose: false,
      withCloseButton: false,
    });

    setTimeout(() => {
      notifications.update({
        id,
        color: "teal",
        title: "Data was loaded",
        message:
          "Notification will close in 2 seconds, you can close this notification now",
        loading: false,
        autoClose: 2000,
        // icon: <IconCheck style={{ width: "18px", height: "18px" }} />, // Adjusted width and height
      });
    }, 3000);
  };

  const def = () => {
    notifications.show({
      //   id: "hello-there",
      withCloseButton: true,
      onClose: () => console.log("unmounted"),
      onOpen: () => console.log("mounted"),
      autoClose: 5000,
      title: "You've been compromised",
      message: "Leave the building immediately",

      color: "white",

      //   icon: <IconX />,
      className: "my-notification-class",
      style: {},
      loading: false,
    });
  };
  return { waiting, def };
};
