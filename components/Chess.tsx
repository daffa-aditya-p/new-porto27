"use client";
import { useState, useEffect, useRef } from "react";
import { Chess, type Square, type PieceSymbol } from "chess.js";
import type { Locale } from "@/lib/site";
const glyph = { p: "♟", b: "♝", q: "♛", k: "♚", r: "♜", n: "♞" };
const pieces = {
  p: ["pawn", "pion"],
  b: ["bishop", "gajah"],
  q: ["queen", "menteri"],
  k: ["king", "raja"],
  r: ["rook", "benteng"],
  n: ["knight", "kuda"],
};
type Status = "idle" | "loading" | "you" | "thinking" | "error" | "over";
export default function Board({ id }: Locale) {
  const [game, setGame] = useState(() => new Chess()),
    [status, set] = useState<Status>("idle"),
    [selected, pick] = useState<Square | null>(null);
  const [last, report] = useState(""),
    [promo, promote] = useState<Square | null>(null);
  const thread = useRef<Worker | null>(null);
  const t = (a: string, b: string) => (id ? b : a);
  const moves = selected ? game.moves({ square: selected, verbose: true }) : [];
  useEffect(() => () => thread.current?.terminate(), []);
  function init() {
    thread.current?.terminate();
    const match = new Chess();
    setGame(match);
    set("loading");
    pick(null);
    promote(null);
    report("");
    try {
      const w = new Worker("/knight/worker.js");
      thread.current = w;
      w.onerror = () => set("error");
      w.onmessage = ({ data }) => {
        if (w !== thread.current) return;
        if (data.type === "ready") return set("you");
        if (data.type !== "move") return set("error");
        try {
          const move = match.move({
            from: data.from,
            to: data.to,
            promotion: data.promotion,
          });
          report(
            move.san +
              " · " +
              data.ms.toFixed(1) +
              " ms · " +
              t("depth ", "kedalaman ") +
              data.depth,
          );
          set(match.isGameOver() ? "over" : "you");
        } catch {
          set("error");
        }
      };
      w.postMessage("init");
    } catch {
      set("error");
    }
  }
  function play(sq: Square, promotion?: PieceSymbol) {
    if (status !== "you") return;
    if (selected && moves.some((m) => m.to === sq)) {
      if (!promotion && moves.some((m) => m.to === sq && m.promotion)) {
        promote(sq);
        return;
      }
      game.move({ from: selected, to: sq, promotion });
      pick(null);
      promote(null);
      if (game.isGameOver()) set("over");
      else {
        set("thinking");
        thread.current?.postMessage(game.fen());
      }
    } else {
      pick(sq !== selected && game.get(sq)?.color === "w" ? sq : null);
      promote(null);
    }
  }
  const message = {
    idle: t(
      "Load the engine to play White.",
      "Muat mesin untuk bermain sebagai putih.",
    ),
    loading: t("Loading weights…", "Memuat bobot…"),
    you: game.inCheck()
      ? t("Check. Your move.", "Skak. Giliran Anda.")
      : t("Your move · White", "Giliran Anda · Putih"),
    thinking: t("Knight is thinking…", "Knight sedang berpikir…"),
    error: t(
      "Engine unavailable. Check WASM SIMD support or retry.",
      "Mesin gagal dimuat. Periksa dukungan WASM SIMD atau coba lagi.",
    ),
    over: game.isCheckmate()
      ? game.turn() === "w"
        ? t("Checkmate · Knight wins", "Skakmat · Knight menang")
        : t("Checkmate · You win", "Skakmat · Anda menang")
      : t("Draw", "Remi"),
  };
  const prev = game.history({ verbose: true }).at(-1);
  return (
    <div className="game">
      <div className="board" aria-label={t("Chessboard", "Papan catur")}>
        {game
          .board()
          .flat()
          .map((p, i) => {
            const x = i % 8,
              y = Math.floor(i / 8),
              sq = ("abcdefgh"[x] + (8 - y)) as Square;
            const can = moves.some((m) => m.to === sq),
              own = p?.color === "w";
            return (
              <button
                key={sq}
                data-square={sq}
                aria-label={
                  sq +
                  (p
                    ? " " +
                      (own ? t("white", "putih") : t("black", "hitam")) +
                      " " +
                      pieces[p.type][+id]
                    : "")
                }
                className={[
                  (x + y) % 2 ? "dark" : "light",
                  own ? "white" : "",
                  can ? "can" : "",
                  selected === sq ? "chosen" : "",
                  prev && [prev.from, prev.to].includes(sq) ? "last" : "",
                ].join(" ")}
                disabled={status !== "you" || (!own && !can)}
                onClick={() => play(sq)}
              >
                {p && glyph[p.type]}
                {x === 0 && <small>{8 - y}</small>}
                {y === 7 && <small className="file">{"abcdefgh"[x]}</small>}
              </button>
            );
          })}
      </div>
      <div className="controls">
        <h3>Knight-NNUE</h3>
        <p>
          {t(
            "Play against my v2 evaluator. Choose a piece, then a marked square. Search runs locally in a WebAssembly worker.",
            "Lawan evaluator v2 saya. Pilih bidak lalu petak bertanda. Pencarian berjalan lokal di worker WebAssembly.",
          )}
        </p>
        <p role="status">
          {promo ? t("Choose promotion", "Pilih promosi") : message[status]}
        </p>
        {promo && (
          <div className="options">
            {(["q", "r", "n", "b"] as const).map((k) => (
              <button key={k} onClick={() => play(promo, k)}>
                {pieces[k][+id]}
              </button>
            ))}
          </div>
        )}
        <button className="pill" disabled={status === "loading"} onClick={init}>
          {status === "idle" || status === "error"
            ? t("Load Knight", "Muat Knight") + " · 6.36 MB"
            : t("Restart game", "Mulai ulang")}
        </button>
        {last && <output>{last}</output>}
      </div>
    </div>
  );
}
