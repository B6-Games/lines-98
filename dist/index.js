export const GAME_URL = "https://b6.games/lines/";

export const GAME_MODES = ["lines", "rectangles", "rings", "blocks"];

export function createGame(mode = "lines") {
  return { mode, url: GAME_URL };
}
