/**
 * Real project photos for the homepage "Recent work" gallery.
 *
 * The gallery stays hidden while this list is empty, so the site never shows
 * placeholder or stock images. To add a project:
 *   1. Put the photo(s) in public/projects/ (JPG or WebP, ~1600px wide).
 *   2. Add an entry below. `before` is optional — include it for before/after pairs.
 *
 * Only list real Bukowski Tree Company jobs, with the customer's OK to show the property.
 */
export type ProjectPhoto = {
  /** Path under public/, e.g. "/projects/concord-oak-after.jpg". */
  src: string;
  /** Describe what the photo shows for screen readers. */
  alt: string;
};

export type Project = {
  /** Short caption, e.g. "Leaning oak removal". */
  title: string;
  /** Town shown under the caption, e.g. "Concord, NC". */
  location: string;
  after: ProjectPhoto;
  before?: ProjectPhoto;
};

export const PROJECTS: readonly Project[] = [];
