import { delay } from "@/utils";
import CustomModal from ".";
import { Divider } from "@mantine/core";
import { Shape } from "@/components";

const About = ({
  opened,
  close,
  openMenu,
  openLogin,
}: ModalControl & { openMenu: () => void; openLogin: () => void }) => {
  return (
    <>
      <CustomModal
        title="about"
        opened={opened}
        close={close}
        center={false}
        showMenu={{
          show: true,
          switch: async () => {
            close();
            await delay(200);
            openMenu();
          },
        }}
      >
        <div className="py-10 sm:pt-[10vh]">
          <h2 className="uppercase font-pixels text-5xl tracking-wider">
            about
          </h2>
          <div className="w-full max-w-[700px] space-y-8 pt-10 sm:text-lg font-extralight">
            <Divider size={"sm"} />
            <h4> Welcome to the ultimate Game of Threes!</h4>
            <p>
              Get ready for a thrilling experience where every click could be
              your next big win. In this game, you simply click the button to
              reveal your cards. Match three shapes to score a win!
            </p>
            <p>
              You start with 5 shape options, but the excitement doesn’t stop
              there. As you rack up wins, the game gets even more interesting.
              Every 5 wins unlocks a new shape option, how far can you go?
            </p>
            <p>
              Think you have what it takes to be at the top?&nbsp;
              <button
                className="text-[#058cd7] hover:underline"
                onClick={async () => {
                  close();
                  await delay(200);
                  openLogin();
                }}
              >
                Sign up
              </button>
              &nbsp;now to join our leaderboard and show off your skills!
            </p>

            <Divider size={"sm"} />
            <ul className="grid gap-2 grid-cols-2 font-extralight">
              <li className="flex gap-3 items-center">
                <button
                  aria-label="open menu"
                  onClick={async () => {
                    close();
                    await delay(200);
                    openMenu();
                  }}
                >
                  <Shape size={15} path={"close"} className="rotate-45 mt-1" />
                </button>
                opens menu
              </li>
              <li className="flex gap-3 items-center">
                <button
                  aria-label="close overlay"
                  onClick={close}
                >
                  <Shape
                    size={15}
                    path={"close"}
                    color="red"
                    className="mt-1"
                  />
                </button>
                closes overlay
              </li>
            </ul>
          </div>
        </div>
      </CustomModal>
    </>
  );
};

export default About;
