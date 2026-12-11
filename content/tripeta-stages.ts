type Stage = { name: string; description: string } & (
  | { status: "Built"; commit: string }
  | { status: "Planned" | "In progress"; commit?: string }
);
// TODO(rajat): supply verified stage statuses and links to their commits.
export const stages: Stage[] = [
  {
    name: "Dagster ingest",
    description:
      "Ingests ~13M NYC taxi trips with idempotent reloads, so re-running a load never duplicates rows.",
    status: "Planned",
  },
  {
    name: "Schema contracts & quality gates",
    description:
      "Rejects bad batches before training: schema contract plus data-quality checks.",
    status: "Planned",
  },
  {
    name: "LightGBM training",
    description: "Trains a trip-duration model and tracks every run in MLflow.",
    status: "Planned",
  },
  {
    name: "MLflow champion/challenger gate",
    description:
      "A new model is promoted only if MAE improves by ≥0.25 min and p95 latency stays under 10 ms.",
    status: "Planned",
  },
  {
    name: "Blue-green deploy",
    description: "Approval-gated GitHub Actions deploy with one-step rollback.",
    status: "Planned",
  },
];
