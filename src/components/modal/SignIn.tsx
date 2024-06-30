import { useState } from "react";
import { useRouter } from "next/router";
import { delay, googleSignUp } from "@/utils";
import CustomModal from ".";
import { useLogin, useSignin } from "@/query";
import {
  CloseButton,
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
  const { mutate: login } = useLogin(close);
  const { mutate: signin } = useSignin(close);
  const [extra, setExtra] = useState(false);

  const [{ email, name, password }, setDets] = useState({
    name: "",
    email: "",
    password: "",
  });

  return (
    <>
      <CustomModal
        title="Auth"
        opened={opened}
        close={close}
        wait={50}
        // center={false}
        showMenu={{
          show: true,
          switch: () => {
            close();
            delay(200);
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
            <form className="animate-in flex-1 flex flex-col w-full justify-center gap-8 text-foreground ">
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
                    leftSection={<IconLock size={16} />}
                    value={password}
                    onChange={(e) => {
                      setDets((p) => ({ ...p, password: e.target.value }));
                    }}
                  />
                </div>
                <div className="flex gap-1 child:w-1/2">
                  <Tabs.Panel value="l">
                    {/* <Transition
                      mounted={!extra}
                      transition={"fade"}
                      duration={200}
                      timingFunction="ease"
                      keepMounted
                    >
                      {(styles) => ( */}
                    <button
                      // style={styles}
                      className="bg-lime-700 py-2 rounded-l-md w-full"
                      type="button"
                      onClick={() => {
                        login({ email, password });
                      }}
                    >
                      Log in
                    </button>
                    {/* )}
                    </Transition> */}
                  </Tabs.Panel>
                  <Tabs.Panel value="s">
                    {/* <Transition
                      mounted={extra}
                      transition={"fade"}
                      duration={200}
                      timingFunction="ease"
                      keepMounted
                    >
                      {(styles) => ( */}
                    <button
                      // style={styles}
                      className="bg-lime-700 py-2 rounded-l-md w-full"
                      type="button"
                      onClick={() => {
                        signin({ email, password });
                      }}
                    >
                      Sign up
                    </button>
                    {/* )}
                    </Transition> */}
                  </Tabs.Panel>
                  <button
                    type="button"
                    className="w-1/2 bg-blue-700 py-2 rounded-r-md"
                    onClick={() => {
                      googleSignUp();
                    }}
                  >
                    Google
                  </button>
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
