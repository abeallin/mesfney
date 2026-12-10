import { eventType } from './event';
import { legalPageType } from './legalPage';
import { projectType } from './project';
import { spendingType } from './spending';
import { teamMemberType } from './teamMember';
import { websiteTextType } from './websiteText';

export const schemaTypes = [
  eventType,
  projectType,
  spendingType,
  teamMemberType,
  legalPageType,
  websiteTextType,
];

/** Documents that always exist once and are edited, never created or deleted. */
export const SINGLETON_TYPES = new Set(['legalPage', 'websiteText']);
