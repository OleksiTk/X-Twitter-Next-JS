export const PAGES = {
  HOME: "/",
  EXPLORE: "/explore",
  PROFILE_FAKE: "/profile-fake",
  SSR: "/ssr",
  SSG: "/ssg",
  ISR: "/isr",
  PROFILE: (username: string) => `/user/${username}`,
};
