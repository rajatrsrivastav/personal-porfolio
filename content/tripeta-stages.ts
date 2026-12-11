// TODO(rajat): confirm built stages with evidence commit URLs.
export const stages = [
  ["Dagster ingest", "Ingest approximately 13 million NYC taxi trips."],
  ["Schema gate", "Validate contracts and quality before training."],
  ["LightGBM train", "Train the duration model and evaluate MAE."],
  [
    "MLflow gate",
    "Require MAE improvement of at least 0.25 minutes and p95 below 10 ms.",
  ],
  ["Blue-green deploy", "Require approval and retain a rollback path."],
];
