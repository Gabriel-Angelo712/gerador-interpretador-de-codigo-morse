const { Board, Led } = require("johnny-five");

//ponto = 1;
//linha = 0;

const combination = {
  A: [1, 0],
  B: [0, 1, 1, 1],
  C: [0, 1, 0, 1],
  D: [0, 1, 1],
  E: [1],
  F: [1, 1, 0, 1],
  G: [0, 0, 1],
  H: [1, 1, 1, 1],
  I: [1, 1],
  J: [1, 0, 0, 0],
  K: [0, 1, 0],
  L: [1, 0, 1, 1],
  M: [0, 0],
  N: [0, 1],
  O: [0, 0, 0],
  P: [1, 0, 0, 1],
  Q: [0, 0, 1, 0],
  R: [1, 0, 1],
  S: [1, 1, 1],
  T: [0],
  U: [1, 1, 0],
  V: [1, 1, 1, 0],
  W: [1, 0, 0],
  X: [0, 1, 1, 0],
  Y: [0, 1, 0, 0],
  Z: [0, 0, 1, 1],
  space: " ",
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const board = new Board();

let input = "Esperanca";
input = input.toUpperCase().split("");

board.on("ready", async () => {
  const led = new Led({
    pin: 12,
  }); // Pino digital 12

  // letterCombination são os valores do array de cada letra
  for (let letter of input) {
    if (!letter.match(" ")) {
      for (letterCombination of combination[letter]) {
        if (letterCombination === 1) {
          led.on();
          await sleep(200);

          led.off();
          await sleep(500);
          continue;
        }

        if (letterCombination === 0) {
          led.on();
          await sleep(1200);

          led.off();
          await sleep(500);
          continue;
        }
      }
      console.log(letter);
      await sleep(2000);
    }

    if (letter.match(" ")) {
      led.off();
      await sleep(4000);
      console.log(letter);
    }
  }
});
