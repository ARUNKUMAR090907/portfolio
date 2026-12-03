"use client";

import dynamic from "next/dynamic";

const ProjectScene = dynamic(
  () => import("./ProjectScene").then((mod) => mod.ProjectScene),
  { ssr: false }
);

export function ProjectSceneWrapper({
  visualType,
}: {
  visualType: "vynora" | "sparkcakes" | "atlantis";
}) {
  return <ProjectScene visualType={visualType} />;
}
