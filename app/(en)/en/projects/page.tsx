import { pageMetadata } from "../../../i18n";
import { ProjectsView } from "../../../views/ProjectsView";

export const metadata = pageMetadata(
  "en",
  "/projects",
  "Projects — Hobson",
  "What I use every day and what I built: public repositories, live sites, and tools that stay on my own machines.",
);

export default function Page() {
  return <ProjectsView lang="en" />;
}
