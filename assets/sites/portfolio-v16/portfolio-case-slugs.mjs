// Public URL aliases for the legacy Framer CMS export.
export const publicCaseSlug = slug => slug === "sir-kensingtons" ? "tagnifi" : slug;
export const storedCaseSlug = slug => slug === "tagnifi" ? "sir-kensingtons" : slug;
export const storedCaseParams = params => params?.u0TjjCMqo === "tagnifi"
  ? {...params, u0TjjCMqo: storedCaseSlug(params.u0TjjCMqo)}
  : params;
