import Link from "next/link";
import { Modal, Button } from "@mantine/core";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";

// import { useFormStatus } from "react-dom";
import { useState, type ComponentProps } from "react";
// import { useRouter } from "next/router";
// import { createClient } from "@/utils/supabase/component";

type Props = ComponentProps<"button"> & {
  pendingText?: string;
};

export default function Login({
  open,
  close,
}: {
  close: () => void;
  open: boolean;
}) {
  // const router = useRouter();
  // const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function logIn() {
    // const { error } = await supabase.auth.signInWithPassword({
    //   email,
    //   password,
    // });
    // if (error) {
    //   console.error(error);
    // }
    // router.push("/");
  }

  async function signUp() {
    // const { error } = await supabase.auth.signUp({ email, password });
    // if (error) {
    //   console.error(error);
    // }
    // router.push("/");
  }
  return (
    <Modal opened={open} onClose={close} title="Authentication">
      {/* Modal content */}
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2">
        <Link
          href="/"
          className="absolute left-8 top-8 py-2 px-4 rounded-md no-underline text-foreground bg-btn-background hover:bg-btn-background-hover flex items-center group text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </Link>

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
          <button type="button" onClick={logIn}>
            Log in
          </button>
          <button type="button" onClick={signUp}>
            Sign up
          </button>
          {/* {searchParams?.message && (
            <p className="mt-4 p-4 bg-foreground/10 text-foreground text-center">
              {searchParams.message}
            </p>
          )} */}
        </form>
      </div>{" "}
    </Modal>
  );
}
