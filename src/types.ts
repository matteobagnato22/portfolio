export type NavItem = {
  href: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  status: string;
  problem: string;
  role: string;
  decisions: string[];
  outcome: string;
  tech: string[];
  href?: string;
  demoHref?: string;
  linkNote?: string;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  tech: string[];
  active?: boolean;
};

export type ContactLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type PageMeta = {
  title: string;
  description: string;
};
