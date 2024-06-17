const winMessages = [
  "Not you winning, ha!",
  "Winner, winner, chicken dinner! 🐔",
  "You must have cheated... just kidding, congrats!",
  "You did it! Pure skill or dumb luck?",
  "Victory looks good on you. Don't get used to it!",
  "Someone call the press, we have a winner!",
  "Whoa, did you just beat the game? Impressive!",
  "You win! Now go brag about it!",
  "Congratulations! Did you hack the game?",
  "Winner alert! Someone get this person a trophy!",
  "You won! Are you sure you didn't peek at the answers?",
  "Great job! Can you teach me your ways?",
  "And the crowd goes wild! 🏆",
  "Is it a bird? Is it a plane? No, it's the winner!",
  "Winning looks good on you. Keep it up!",
  "You actually won? Did pigs just fly? 🐷✈️",
  "Stop, you're making the rest of us look bad!",
  "Well, aren't you a little superstar?",
  "You've won! Now go forth and gloat!",
  "How did you do that? Seriously, tell me your secrets!",
];
const loseMessages = [
  "And I oop-",
  "Better luck next time, superstar!",
  "Womp womp! Give it another shot!",
  "You lost! Ha!",
  "Ouch! That one stings, doesn't it?",
  "Another one, thank you!",
  "Game over!",
  "Looks like the game won this round. Rematch?",
  "Oops! That didn't go as planned, did it?",
  "Nice try! Keep that chin up!",
  "F for effort!",
  "Well...!",
  "Again!",
];
const almostMessages = [
  "So close, yet so far!",
  "bet you thought you had it ha!",
  "Well, that was a rollercoaster!",
  "So close!",
  "Congrats, you gotn't!",
];

const getGameMessage = (selectedPaths: string[]) => {
  const getRandomMessage = (messages: string[]) => {
    const index = Math.floor(Math.random() * messages.length);
    return messages[index];
  };
  switch (true) {
    case new Set(selectedPaths).size === 1:
      return getRandomMessage(winMessages);
    case new Set(selectedPaths).size === 2:
      return getRandomMessage(almostMessages);
    case new Set(selectedPaths).size === 3:
      return getRandomMessage(loseMessages);
    default:
      return "Invalid game state!";
  }
};
export { almostMessages, loseMessages, winMessages, getGameMessage };
