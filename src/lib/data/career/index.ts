import { JOBINFO_CDI, JOBINFO_TLPG, JOBINFO_ABB } from "./jobs";
import type { JobTemp } from "./jobs";


export * from './jobs';
export * from './jobduties';


export const CAREER_INFO: JobTemp[] = [ JOBINFO_CDI, JOBINFO_TLPG, JOBINFO_ABB ];