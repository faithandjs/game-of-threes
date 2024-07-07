import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const { duration, end, to, toggleActions, ease } = {
  ease: "power1.inOut",
  to: { x: 0, y: 0, opacity: 1 },
  toggleActions: "play none complete reverse",
  end: "bottom 80%",
  duration: 1.4,
};

export const animations = () => {
  const cards = document.querySelectorAll(".card");

  const ci_tl = gsap.timeline({
    paused: true,
    ease,
    scrollTrigger: {
      trigger: "#ci-wrapper",
      start: `top bottom-=500`,
      end,
      toggleActions,
    },
  });
  cards.forEach((card) => {
    ci_tl.to(
      card,
      {
        ...to,
        duration: 1,
      },
      "<+=.1"
    );
  });
  const reveal_cards = () => {
    const tl = gsap.timeline({ paused: true });

    cards.forEach((card, id) => {
      tl.to(
        card,
        {
          rotateY: "180",
          duration: 0.4,
        },
        0.1 * id
      )
        .to(
          card.firstChild,
          {
            opacity: 0,
            zIndex: -100,
          },
          "<"
        )
        .to(
          card.lastChild,
          {
            opacity: 1,
            duration: 0.4,
          },
          "<"
        );
    });

    return tl;
  };
  const conceal_cards = () => {
    const tl = gsap.timeline({ paused: true });

    cards.forEach((card) => {
      tl.to(
        card,
        {
          rotateY: 0,
          duration: 0.1,
        },
        0.1
      )
        .to(
          card.firstChild,
          {
            opacity: 1,
            zIndex: 1,
            duration: 0.1,
          },
          0
        )
        .to(
          card.lastChild,
          {
            opacity: 0,
          },
          0
        );
    });

    return tl;
  };
  return {
    ci_tl,
    reveal_cards,
    conceal_cards,
  };
};

export const fallingShapes = () => {
  const timeline = gsap.timeline({ paused: true });
  const shapes = document.querySelectorAll(".win");

  shapes.forEach((shape, id) => {
    timeline.to(
      shape,
      {
        y: "85vh",
        duration: 5,
      },
      1 * id
    );
  });

  return timeline;
};
