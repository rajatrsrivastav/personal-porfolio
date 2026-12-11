import VisibleDemo from "./VisibleDemo";
import { stages } from "../../content/tripeta-stages";
import { termrentCommands } from "../../content/termrent-replay";
export function Demo({ kind }: { kind: "Terminal" | "Pipeline" }) {
  const terminal = (
    <div className="term">
      <div className="term-bar">~/projects — termrent</div>
      <div className="cmds">
        {termrentCommands.map(({ command }) => (
          <span className="cmd" key={command}>
            {command.replace("npx termrent ", "")}
          </span>
        ))}
      </div>
      <pre>
        $ npx termrent
        <br />
        <br />
        Recorded CLI output pending.
        <br />
        Select a command to inspect its syntax.
      </pre>
    </div>
  );
  const pipeline = (
    <div className="pipe">
      <div className="pipe-head">
        <span className="label">Pipeline topology</span>
      </div>
      <div className="stages">
        {stages.map(([name], index) => (
          <div className={"st " + (index === 0 ? "on" : "")} key={name}>
            <span className="node">0{index + 1}</span>
            <span>{name}</span>
          </div>
        ))}
      </div>
      <dl className="pipe-note">
        <dt>Stage 01</dt>
        <dd>{stages[0][1]}</dd>
        <dt>Status</dt>
        <dd>Evidence and implementation status awaiting confirmation.</dd>
      </dl>
    </div>
  );
  return (
    <VisibleDemo kind={kind}>
      {kind === "Terminal" ? terminal : pipeline}
    </VisibleDemo>
  );
}
