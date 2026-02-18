import { afterAll, describe, expect, it } from '@jest/globals';
import { formatDate, getDomainDetailViewMode } from 'modules/domain';

const mockLocation = (url: string): void => {
  window.history.pushState({}, '', url);
};

describe('modules/domain', () => {
  describe('#getDomainDetailViewMode', () => {
    const originalLocation = window.location.href;

    afterAll(() => {
      // revert to initial location value
      mockLocation(originalLocation);
    });

    it('should return correct domain detail view mode', () => {
      mockLocation('/');
      expect(getDomainDetailViewMode()).toEqual('default');

      mockLocation('/?mode=');
      expect(getDomainDetailViewMode()).toEqual('default');

      mockLocation('/?mode=TEST');
      expect(getDomainDetailViewMode()).toEqual('default');

      mockLocation('/?mode=verbose');
      expect(getDomainDetailViewMode()).toEqual('verbose');
    });
  });

  describe('#formatDate', () => {
    it('should return correctly formatted date', () => {
      expect(formatDate('2021-01-15T00:00:00Z')).toEqual(
        '15. 01. 2021 00:00:00',
      );
      expect(formatDate('1900-01-01T01:01:01Z')).toEqual(
        '01. 01. 1900 01:01:01',
      );
      expect(formatDate('1999-12-31T23:59:59Z')).toEqual(
        '31. 12. 1999 23:59:59',
      );
    });

    it('should return empty string on invalid date', () => {
      expect(formatDate('')).toEqual('');
      expect(formatDate('INVALID')).toEqual('');
      expect(formatDate('12-12-2000')).toEqual('');
    });
  });
});
