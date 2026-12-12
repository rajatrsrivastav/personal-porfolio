import { stages } from "../../content/tripeta-stages";

const shortNames = ["Ingest", "Contracts", "Train", "Gate", "Deploy"];

export default function StageLabel({ index }: { index: number }) {
  const { name } = stages[index];
  const [first, second] = name.split("/");
  return (
    <span className="stage-label">
      <span className="visually-hidden">{name}</span>
      <span className="stage-full" aria-hidden="true">
        {first}{second && <>/<wbr />{second}</>}
      </span>
      <span className="stage-short" aria-hidden="true">
        {shortNames[index]}
      </span>
    </span>
  );
}
