// TODO(rajat): confirm the publication date and reading time on AWS Builder Center.
export const writing = [
  {
    title: "A Complaint Was Marked Resolved. The Dust Was Still There.",
    url: "https://builder.aws.com/content/3KYQ00HOS06uxWSOJknXx6dl4E8/a-complaint-was-marked-resolved-the-dust-was-still-there",
    source: "AWS Builder Center",
    summary:
      "How our team built AirWatch to track construction dust complaints in Mumbai and verify what happened after they were filed.",
    archive: "/blog/a-complaint-was-marked-resolved-the-dust-was-still-there",
  },
] satisfies {
  title: string;
  url: string;
  source: string;
  summary: string;
  archive: string;
  date?: string;
  readMinutes?: number;
}[];
