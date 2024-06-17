import Link from "next/link";
import { Modal, Button } from "@mantine/core";
import { headers } from "next/headers";
import { useDisclosure } from "@mantine/hooks";
import { redirect } from "next/navigation";

import { useFormStatus } from "react-dom";
import { useState, type ComponentProps } from "react";
import { useRouter } from "next/router";
import { logIn, signUp } from "@/utils/supabase/actions";
import { paths } from "@/utils/paths";

const Signin = ({ open, close }: { close: () => void; open: boolean }) => {
  const router = useRouter();
  // const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <Modal
        opened={open}
        onClose={close}
        fullScreen
        centered
        w={"100%"}
        classNames={{
          content: "!bg-transparent",
          body: "!h-full flex justify-center items-center",
        }}
        withCloseButton={false}
        transitionProps={{
          transition: "fade",
          duration: 200,
          timingFunction: "linear",
        }}
        overlayProps={{
          backgroundOpacity: 0.15,
          blur: 5,
          bg: "#22221186",
        }}
      >
        {" "}
        <button onClick={close} className="absolute top-6 right-6">
          <svg width="15" height="15" viewBox="0 0 100 100">
            <path d={paths.close[0]} fill={"red"} />
          </svg>
        </button>
        <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2">
          <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
            <label className="text-md" htmlFor="email">
              Email
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-6"
              name="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label className="text-md" htmlFor="password">
              Password
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-6"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => {
                logIn({ email, password });
              }}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                signUp({ email, password });
              }}
            >
              Sign up
            </button>
            {/* {searchParams?.message && (
            <p className="mt-4 p-4 bg-foreground/10 text-foreground text-center">
              {searchParams.message}
            </p>
          )} */}
          </form>
        </div>
      </Modal>
    </>
  );
};

export default Signin;
