import { notifications } from "@mantine/notifications";

const base = {
  autoClose: 4000,
  withCloseButton: true,
  classNames: { title: "!font-pixels !uppercase" },
};

export const notif = {
  success: (message: string, title = "nice") =>
    notifications.show({ ...base, title, message, color: "#4FAF44" }),
  error: (message: string, title = "oops") =>
    notifications.show({ ...base, title, message, color: "red" }),
  info: (message: string, title?: string) =>
    notifications.show({ ...base, title, message, color: "#058CD7" }),
};
