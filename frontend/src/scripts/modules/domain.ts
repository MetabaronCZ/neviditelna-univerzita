import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { domainDetailSchema } from '@project/api-types';

import { createDataParser } from 'modules/parse';

export const viewModeParam = 'mode';
const defaultMode = 'default';
const verboseMode = 'verbose';
export type DomainDetailViewMode = typeof defaultMode | typeof verboseMode;

const isViewMode = (value: unknown): value is DomainDetailViewMode => {
  return value === defaultMode || value === verboseMode;
};

// extract domain detail view mode from URL
export const getDomainDetailViewMode = (): DomainDetailViewMode => {
  const params = new URLSearchParams(location.search);
  const mode = params.get(viewModeParam);
  return isViewMode(mode) ? mode : 'default';
};

// date formatter
export const formatDate = (value: string): string => {
  try {
    const zonedDate = toZonedTime(value, 'UTC');
    return format(zonedDate, 'dd. MM. yyyy HH:mm:ss');
  } catch (error) {
    return '';
  }
};

// API response data parser
export const parseDomainDetailResponse = createDataParser(
  domainDetailSchema,
  'Could not parse API response for DomainDetailData',
);
