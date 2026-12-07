import { pageMetadata } from "../../i18n";
import { ProjectsView } from "../../views/ProjectsView";

export const metadata = pageMetadata(
  "zh",
  "/projects",
  "项目 — Hobson",
  "我每天在用的，和我做出来的：开源仓库、在线站点，以及只在自己机器上用的工具。",
);

export default function Page() {
  return <ProjectsView lang="zh" />;
}
