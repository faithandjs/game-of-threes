import { useState } from "react";
import { delay } from "@/utils";
import CustomModal from ".";
import { useGoogleLogin, useLogin, useSignin } from "@/query";
import {
  Button,
  Input,
  PasswordInput,
  Tabs,
  Transition,
} from "@mantine/core";
import { IconAt, IconLock, IconUserCircle } from "@tabler/icons-react";

const Signin = ({
  opened,
  close,
  openMenu,
}: ModalControl & { openMenu: () => void }) => {
  const { mutate: login, status: loginStatus } = useLogin(close);
  const { mutate: signin, status: signinStatus } = useSignin(close);
  const { mutate: google, status: googleStatus } = useGoogleLogin();
  const [extra, setExtra] = useState(false); // true on the sign up tab

  const [{ email, name, password }, setDets] = useState({
    name: "",
    email: "",
    password: "",
  });

  const busy = [loginStatus, signinStatus, googleStatus].includes("pending");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (extra) {
      signin({ email: email.trim(), password, name });
    } else {
      login({ email: email.trim(), password });
    }
  };

  return (
    <>
      <CustomModal
        title="Auth"
        opened={opened}
        close={close}
        // center={false}
        showMenu={{
          show: true,
          switch: async () => {
            close();
            await delay(200);
            openMenu();
          },
        }}
      >
        <Tabs
          variant="default"
          radius="xs"
          defaultValue="l"
          color="#4FAF44"
          onChange={(t) => {
            if (t === "s") {
              setExtra(true);
            } else {
              setExtra(false);
            }
          }}
        >
          <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2">
            <form
              onSubmit={submit}
              className="animate-in flex-1 flex flex-col w-full justify-center gap-8 text-foreground ">
              <Tabs.List
                grow
                className="child:!text-yellow child:uppercase child:font-pixels child:!text-xl pb"
              >
                <Tabs.Tab value="l">Login</Tabs.Tab>
                <Tabs.Tab value="s">Sign up</Tabs.Tab>
              </Tabs.List>
              <div>
                <div className="space-y-4 mb-4">
                  <Transition
                    mounted={extra}
                    transition={"pop"}
                    duration={70}
                    timingFunction="ease"
                    keepMounted
                  >
                    {(styles) => (
                      <Input
                        style={styles}
                        radius="md"
                        size="lg"
                        leftSection={<IconUserCircle size={16} />}
                        placeholder="Name"
                        aria-label="Name"
                        autoComplete="nickname"
                        tabIndex={extra ? 0 : -1}
                        value={name}
                        onChange={(e) => {
                          setDets((p) => ({ ...p, name: e.target.value }));
                        }}
                      />
                    )}
                  </Transition>
                  <Input
                    radius="md"
                    size="lg"
                    leftSection={<IconAt size={16} />}
                    placeholder="Email"
                    aria-label="Email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setDets((p) => ({ ...p, email: e.target.value }));
                    }}
                  />

                  <PasswordInput
                    radius="md"
                    size="lg"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    aria-label="Password"
                    autoComplete={extra ? "new-password" : "current-password"}
                    required
                    leftSection={<IconLock size={16} />}
                    value={password}
                    onChange={(e) => {
                      setDets((p) => ({ ...p, password: e.target.value }));
                    }}
                  />
                </div>
                <div className="flex gap-1 child:w-1/2">
                  <Tabs.Panel value="l">
                    <Button
                      unstyled
                      loading={loginStatus === "pending"}
                      className="bg-lime-700 py-2 rounded-l-md w-full"
                      type="submit"
                    >
                      Log in
                    </Button>
                  </Tabs.Panel>
                  <Tabs.Panel value="s">
                    <Button
                      unstyled
                      loading={signinStatus === "pending"}
                      className="bg-lime-700 py-2 rounded-l-md w-full"
                      type="submit"
                    >
                      Sign up
                    </Button>
                  </Tabs.Panel>
                  <Button
                    unstyled
                    loading={googleStatus === "pending"}
                    type="button"
                    className="w-1/2 bg-blue-700 py-2 rounded-r-md"
                    onClick={() => google()}
                  >
                    Google
                  </Button>
                </div>
              </div>

              {/* {searchParams?.message && (
            <p className="mt-4 p-4 bg-foreground/10 text-foreground text-center">
              {searchParams.message}
            </p>
          )} */}
            </form>
          </div>
        </Tabs>
      </CustomModal>
    </>
  );
};

export default Signin;

// <div
//   id="g_id_onload"
//   data-client_id={client_id}
//   data-context="signin"
//   data-ux_mode="popup"
//   data-callback=""
//   // data-callback="handleSignInWithGoogle"
//   data-nonce=""
//   data-auto_select="true"
//   data-itp_support="true"
//   data-use_fedcm_for_prompt="true"
// ></div>

// <div
//   className="g_id_signin"
//   data-type="standard"
//   data-shape="pill"
//   data-theme="filled_blue"
//   data-text="continue_with"
//   data-size="medium"
//   data-logo_alignment="left"
// ></div>
