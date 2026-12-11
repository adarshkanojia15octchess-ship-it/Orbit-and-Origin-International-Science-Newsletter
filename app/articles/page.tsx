import { redirect } from "next/navigation";

export const metadata = {
  title: "Reading Room",
  description: "Explore the published ORBIT & ORIGIN issue archive.",
};

export default function ArticlesArchiveRedirect() {
  redirect("/issues");
}
