export type GameMode = "lines" | "rectangles" | "rings" | "blocks";

export declare const GAME_URL: "https://b6.games/lines/";
export declare const GAME_MODES: readonly GameMode[];
export declare function createGame(mode?: GameMode): { mode: GameMode; url: string };
