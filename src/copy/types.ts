import type { Lang, ProjectId, RoleId, SocialId } from "../data/profile";

/** A sentence with one link in it: text before, the link text, text after. */
export type Linked = readonly [before: string, link: string, after: string];

/** A label that is a word on screen and a fuller phrase for screen readers. */
export type Spoken = { before: string; word: string; after: string };

/**
 * Every string a visitor reads, punctuation included. Components never type
 * punctuation themselves, so Persian gets «،» and «؛» and English gets
 * commas without either side having to know about the other.
 */
export type Copy = {
  lang: Lang;
  dir: "ltr" | "rtl";
  /** BCP 47 tag for Intl, which also picks the calendar and digits. */
  locale: string;
  ogLocale: string;
  home: string;

  head: { title: string; description: string; ogImageAlt: string };

  name: string;
  skip: string;
  navLabel: string;
  nav: { essays: string; work: string; code: string; contact: string };
  otherLang: { text: string; lang: Lang; href: string };
  /** The theme button names the theme it switches to. */
  theme: { toDark: Spoken; toLight: Spoken };

  /** Separator between parts of a meta line. */
  sep: string;
  /** Joins two dates into a range. */
  range: (from: string, to: string) => string;
  /** The current role's range. */
  rangeOpen: (from: string) => string;

  intro: Linked;

  essays: {
    heading: string;
    stem: string;
    note: (count: string) => Linked;
    count: (count: string) => string;
    latest: string;
    minutesLong: (n: string) => string;
    minutesShort: (n: string) => string;
    all: string;
  };

  work: {
    heading: string;
    roles: Record<RoleId, { role: string; org: string; body: string }>;
    resume: string;
    resumeLinks: { text: string; href: string }[];
  };

  code: {
    heading: string;
    lede: string;
    play: string;
    source: string;
    more: string;
    projects: Record<ProjectId, string>;
  };

  contact: {
    heading: string;
    about: string;
    emailLine: string;
    copy: string;
    copied: string;
    copiedStatus: string;
    socials: Record<SocialId, string>;
    portraitAlt: string;
  };

  colophon: {
    rights: (year: string) => string;
    synced: (date: string) => string;
    build: (sha: string) => string;
    source: string;
  };

  notFound: { title: string; body: string; link: string; pageTitle: string };
};
