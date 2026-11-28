import gsap from "gsap";

export const animations = () => {
  const cards = gsap.utils.toArray<HTMLElement>(".card");

  // cards slide up and fade in on first load
  const intro = () =>
    gsap.timeline({ paused: true }).to(cards, {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "power1.inOut",
    });

  const reveal_cards = () => {
    const tl = gsap.timeline({ paused: true });

    cards.forEach((card, id) => {
      tl.to(card, { rotateY: "180", duration: 0.4 }, 0.1 * id)
        .to(card.firstChild, { opacity: 0, zIndex: -100 }, "<")
        .to(card.lastChild, { opacity: 1, duration: 0.4 }, "<");
    });

    return tl;
  };

  const conceal_cards = () => {
    const tl = gsap.timeline({ paused: true });

    cards.forEach((card) => {
      tl.to(card, { rotateY: 0, duration: 0.1 }, 0.1)
        .to(card.firstChild, { opacity: 1, zIndex: 1, duration: 0.1 }, 0)
        .to(card.lastChild, { opacity: 0 }, 0);
    });

    return tl;
  };

  return { intro, reveal_cards, conceal_cards };
};
