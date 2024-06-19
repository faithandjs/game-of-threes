import { useState } from "react";
import { useRouter } from "next/router";
import { delay } from "@/utils";
import CustomModal from ".";
import { useLogin, useSignin } from "@/query";

const Signin = ({
  opened,
  close,
  openMenu,
}: ModalControl & { openMenu: () => void }) => {
  const router = useRouter();
  const { mutate: login } = useLogin(close);
  const { mutate: signin } = useSignin(close);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <CustomModal
        title="Auth"
        opened={opened}
        close={close}
        wait={50}
        showMenu={{
          show: true,
          switch: () => {
            close();
            delay(200);
            openMenu();
          },
        }}
      >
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
                login({ email, password });
              }}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                signin({ email, password });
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
      </CustomModal>
    </>
  );
};

export default Signin;
