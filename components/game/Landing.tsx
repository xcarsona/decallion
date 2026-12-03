import Link from "next/link";

/* 16x16 pixel icons for the two doors. '#' is the main colour, 'o' a white highlight, '-' a darker shade. */
const TROPHY = [
  "................",
  "...##########...",
  ".##.########.##.",
  ".#..#o######..#.",
  ".#..#o######..#.",
  ".##.#o######.##.",
  "..###o######-#..",
  "....########....",
  ".....######.....",
  "......####......",
  ".......##.......",
  ".......##.......",
  "......####......",
  "....########....",
  "....#------#....",
  "....########....",
];
const PAPER = [
  "................",
  "...########.....",
  "...#oooooo##....",
  "...#oooooo#o#...",
  "...#oooooo####..",
  "...#ooooooooo#..",
  "...#o------oo#..",
  "...#ooooooooo#..",
  "...#o-------o#..",
  "...#ooooooooo#..",
  "...#o-----ooo#..",
  "...#ooooooooo#..",
  "...#o-------o#..",
  "...#ooooooooo#..",
  "...###########..",
  "................",
];

function PixelIcon({ rows, color, shade }: { rows: string[]; color: string; shade: string }) {
  const cells: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x];
      if (c !== ".") cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={c === "o" ? "#eef3fb" : c === "-" ? shade : color} />);
    }
  });
  return <svg className="doorico" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">{cells}</svg>;
}

/** The first screen: the name, what the game is, and two doors. Play goes on to the cluster picker; Guides leaves
    for the event guides. */
export function Landing({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="view landing">
      <div className="vbody">
        <div className="lhead">
          <div className="ltitle" aria-hidden="true">Deca<span>llion</span></div>
          <h2 className="lsub">Climb higher with the rarer answer</h2>
          <p className="ltag">7 prompts · 25 seconds each · business trivia for DECA competitors</p>
        </div>
        <div className="doors">
          <button type="button" className="door play" id="playDoor" onClick={onPlay}>
            <PixelIcon rows={TROPHY} color="#f2c14e" shade="#a87a1c" />
            <span className="dname">Play</span>
            <span className="dsub">Pick a career cluster and start today&apos;s climb</span>
          </button>
          <Link className="door guides" id="guidesDoor" href="/guides">
            <PixelIcon rows={PAPER} color="#7fe3f2" shade="#3d8fa3" />
            <span className="dname">Guides</span>
            <span className="dsub">Study your event, unit by unit, then test yourself</span>
          </Link>
        </div>
        <nav className="lmore" aria-label="More">
          <Link href="/study">Study list</Link>
          <Link href="/log">Training log</Link>
          <Link href="/leaderboard">Leaderboard</Link>
        </nav>
      </div>
    </div>
  );
}
