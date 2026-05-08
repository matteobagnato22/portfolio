export type NavItem = {
  href: string;
  label: string;
};

export type Stat = {
  value: string;
  sup: string
  label: string;
};

export type SkillBar = {
  label: string;
  value: number;
  tone: 'blue' | 'orange' | 'green';
};

export type GitCommit = {
  hash: string;
  tag?: string;
  message: string;
};

export type Project = {
  id: string;
  title: string;
  kind: 'Fullstack' | 'Backend' | 'Frontend';
  description: string;
  tech: string[];
  href: string;
  commits?: GitCommit[];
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
