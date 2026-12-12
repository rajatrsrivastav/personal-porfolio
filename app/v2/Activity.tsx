import ExtLink from "../../components/ExtLink";
import { getActivity } from "./data";
const colors = [
  "var(--rule)",
  "var(--ink-3)",
  "var(--ink-2)",
  "var(--ink)",
  "var(--ink)",
];
export default async function Activity() {
  const { days } = await getActivity();
  const cells = days.slice(-364);
  return (
    <figure className="activity">
      <svg viewBox="0 0 676 91" aria-hidden="true">
        {cells.map(([date, count, level], index) => (
          <rect
            key={date}
            x={Math.floor(index / 7) * 13}
            y={(index % 7) * 13}
            width="10"
            height="10"
            fill={colors[Number(level)] ?? colors[0]}
          >
            <title>{`${date}: ${count} contributions`}</title>
          </rect>
        ))}
      </svg>
      <figcaption className="label">
        <ExtLink href="https://github.com/rajatrsrivastav">GitHub · last 12 months</ExtLink>
      </figcaption>
    </figure>
  );
}
