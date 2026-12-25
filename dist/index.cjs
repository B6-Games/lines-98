"use strict";

const GAME_URL = "https://b6.games/lines/";

const GAME_MODES = ["lines", "rectangles", "rings", "blocks"];

function createGame(mode = "lines") {
  return { mode, url: GAME_URL };
}

module.exports = {
  GAME_URL,
  GAME_MODES,
  createGame,
};
