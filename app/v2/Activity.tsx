import snapshot from "./activity.json";
export default function Activity() {
  const days = snapshot.days.slice(-364);
  return (
    <figure className="activity">
      <div className="heat" aria-hidden="true">
        {days.map(([date, count, level]) => (
          <i
            key={date}
            className={"l" + level}
            title={`${date}: ${count} contributions`}
          />
        ))}
      </div>
      <figcaption className="label">
        GitHub activity · snapshot {snapshot.capturedOn} ·{" "}
        <a href="https://github.com/rajatrsrivastav">View profile</a>
      </figcaption>
    </figure>
  );
}
