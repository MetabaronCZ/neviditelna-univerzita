import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { render } from '@testing-library/vue';
import { afterEach, describe, expect, it } from '@jest/globals';

import DomainDetailPage from 'components/pages/DomainDetailPage.vue';

const mock = new MockAdapter(axios, { onNoMatch: 'throwException' });

afterEach(() => {
  mock.reset();
  mock.resetHistory();
});

describe('components/pages/DomainDetailPage', () => {
  it('should work', () => {
    const screen = render(DomainDetailPage);
    expect(1 + 2).toEqual(3);
  });
});
