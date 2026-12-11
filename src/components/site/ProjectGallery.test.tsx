import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProjectGallery } from "./ProjectGallery";

describe("ProjectGallery", () => {
  it("renders nothing until real project photos are added", () => {
    expect(renderToStaticMarkup(<ProjectGallery projects={[]} />)).toBe("");
  });

  it("renders captions and before/after labels for listed projects", () => {
    const html = renderToStaticMarkup(
      <ProjectGallery
        projects={[
          {
            title: "Leaning oak removal",
            location: "Concord, NC",
            before: { src: "/projects/a-before.jpg", alt: "Oak leaning over a roof" },
            after: { src: "/projects/a-after.jpg", alt: "Yard after the oak was removed" },
          },
        ]}
      />,
    );
    expect(html).toContain("Recent Bukowski Tree Company Jobs");
    expect(html).toContain("Leaning oak removal");
    expect(html).toContain("Before");
    expect(html).toContain('alt="Yard after the oak was removed"');
  });
});
