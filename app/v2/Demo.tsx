import VisibleDemo from "./VisibleDemo";
import StageLabel from "./StageLabel";
import { stages } from "../../content/tripeta-stages";
import { termrentCommands } from "../../content/termrent-replay";
export function Demo({ kind }: { kind: "Terminal" | "Pipeline" }) {
  const terminal = (
    <div className="term">
      <div className="term-bar">Interactive CLI preview</div>
      <div className="cmds">
        {termrentCommands.map(({ command, label }) => (
          <span className="cmd" key={command}>
            {label}
          </span>
        ))}
      </div>
      <pre>{"$ npx termrent\n\n" + termrentCommands[0].output.join("\n")}</pre>
      <p className="terminal-caption">
        Scripted from the README · local relay walkthrough
      </p>
    </div>
  );
  const pipeline = (
    <div className="pipe">
      <div className="pipe-head">
        <span className="label">Pipeline topology</span>
      </div>
      <div className="stages">
        {stages.map(({ name }, index) => (
          <div className={"st " + (index === 0 ? "on" : "")} key={name}>
            <span className="node">0{index + 1}</span>
            <StageLabel index={index} />
          </div>
        ))}
      </div>
      <dl className="pipe-note">
        <dt>Stage 01</dt>
        <dd>{stages[0].description}</dd>
        <dt>Status</dt>
        <dd>Planned</dd>
      </dl>
    </div>
  );
  return (
    <VisibleDemo kind={kind}>
      {kind === "Terminal" ? terminal : pipeline}
    </VisibleDemo>
  );
}
