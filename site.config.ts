import type { Section } from "@/lib/site";

export const config = {
  course: "data-driven-design",
  term: "Spring 2026",
  short: "Data-driven Design",
  description: "ARCHST 4325RI / 7325, Spring 2026, University of Missouri. Nine team research projects on building performance with simulation, data and machine learning.",
  footer: "Department of Architectural Studies, University of Missouri",
  summary: undefined as string[] | undefined,
  deliverables: undefined as { text: string; href?: string }[] | undefined,
  sections: [
    {
      id: "projects",
      nav: "Projects",
      title: "Team research projects",
      all: true,
      note: "Nine projects from Spring 2026. Each team framed a research question, built a reproducible workflow and presented a poster at Show Me Research Week. Open a project to see its figures, videos and every file the team submitted.",
      files: [],
    },
  ] as Section[],
};
