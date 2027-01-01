import { parsecv } from './parser';
import summary from '../basic/cv-summary.md?raw';
import skills from '../skills/cv-skills.md?raw';
import career from '../career/cv-career.md?raw';
import education from '../education/cv-education.md?raw';
import credentials from '../certs/cv-credentials.md?raw';
import projects from '../projects/cv-projects.md?raw';
import references from '../references/cv-references.md?raw';

export * from './types';
export * from './parser';
export * from './inline';
export * from './resolve';

// Import from '#lib/data/cv/index.ts'. Not re-exported by '#lib/data' until the pages switch over.
export const CV_SUMMARY = parsecv(summary, { entrylevel: 2 });
export const CV_SKILLS = parsecv(skills, { entrylevel: 3 });
export const CV_CAREER = parsecv(career, { entrylevel: 1 }); // split on its <!--T1--> tags
export const CV_EDUCATION = parsecv(education, { entrylevel: 2 });
export const CV_CREDENTIALS = parsecv(credentials, { entrylevel: 2 });
export const CV_PROJECTS = parsecv(projects, { entrylevel: 2 });
export const CV_REFERENCES = parsecv(references, { entrylevel: 1 });

export const CV_DOCS = [CV_SUMMARY, CV_SKILLS, CV_CAREER, CV_EDUCATION, CV_CREDENTIALS, CV_PROJECTS, CV_REFERENCES];
