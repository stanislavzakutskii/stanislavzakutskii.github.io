// Public URL aliases for the legacy Framer CMS export.
const publicSlugs = new Map([
  ["sir-kensingtons", "tagnifi"],
  ["french-s-mustard-redesign", "tagmarkets"],
]);
const storedSlugs = new Map(Array.from(publicSlugs, ([stored, published]) => [published, stored]));
export const publicCaseSlug = slug => publicSlugs.get(slug) ?? slug;
export const storedCaseSlug = slug => storedSlugs.get(slug) ?? slug;
export function storedCaseParams(params) {
  const slug = params?.u0TjjCMqo;
  const stored = storedCaseSlug(slug);
  return stored === slug ? params : {...params, u0TjjCMqo: stored};
}
