import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "career-coach",
  name: "Career Coach",
  isDev: process.env.NODE_ENV === "development",
});
