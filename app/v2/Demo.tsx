import VisibleDemo from "./VisibleDemo";
import StageLabel from "./StageLabel";
import { stages } from "../../content/tripeta-stages";
import InlineTermrent from "./InlineTermrent";
export function Demo({ kind }: { kind: "Terminal" | "Pipeline" }) {
  if (kind === "Terminal") return <InlineTermrent />;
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
      {pipeline}
    </VisibleDemo>
  );
}
