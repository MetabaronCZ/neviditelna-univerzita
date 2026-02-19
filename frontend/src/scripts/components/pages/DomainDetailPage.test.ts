import axios from 'axios';
import { mount } from '@vue/test-utils';
import MockAdapter from 'axios-mock-adapter';
import { afterEach, describe, expect, it, vi } from 'vitest';

import DomainDetailPage from 'components/pages/DomainDetailPage.vue';
import mockData from './../../../../../api-mock/src/db/domain-detail.json';

// Temporary fix for MockAdapter issue (https://github.com/ctimmerm/axios-mock-adapter/issues/400)
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const mock = new MockAdapter(axios, { onNoMatch: 'throwException' });

// force Promises execution
const flushPromises = (): Promise<number> => {
  return new Promise((resolve) => setTimeout(resolve));
};

afterEach(() => {
  mock.reset();
  mock.resetHistory();
});

describe('components/pages/DomainDetailPage', () => {
  it('should fetch data', async () => {
    mock.onGet('/api/domain/detail').reply(200, mockData);

    const spy = vi.spyOn(axios, 'get');
    expect(spy).not.toBeCalled();

    mount(DomainDetailPage);
    await flushPromises();

    expect(spy).toBeCalledTimes(1);
    expect(spy).lastCalledWith('/api/domain/detail');

    const response = await spy.mock.results[0].value;
    expect(response.status).toEqual(200);

    expect(response.data).toEqual(
      expect.objectContaining({
        fqdn: 'neviditelna-univerzita.cz',
        sponsoring_registrar: 'REG-GENREG',
      }),
    );
  });

  it('should be well formed webpage', async () => {
    mock.onGet('/api/domain/detail').reply(200, mockData);

    const wrapper = mount(DomainDetailPage);
    await flushPromises();

    expect(wrapper.find('main').exists()).toBeTruthy();
    expect(wrapper.find('header').exists()).toBeTruthy();
    expect(wrapper.find('footer').exists()).toBeTruthy();

    const h1 = wrapper.find('h1');
    expect(h1.exists()).toBeTruthy();
    expect(h1.text()).toEqual('Domény');

    const user = wrapper.find('.UserData');
    expect(user.exists()).toBeTruthy();
    expect(user.text()).toEqual('Jan Musílek');

    const errorMessage = wrapper.find('.ErrorBox');
    expect(errorMessage.exists()).toBeFalsy();
  });

  it('should show API error', async () => {
    mock.onGet('/api/domain/detail').reply(404);

    const wrapper = mount(DomainDetailPage);
    await flushPromises();

    const errorMessage = wrapper.find('.ErrorBox');
    expect(errorMessage.exists()).toBeTruthy();

    expect(errorMessage.text()).toEqual(
      'Při načítání obsahu stránky došlo k chybě!',
    );
  });

  it('should toggle verbose mode', async () => {
    mock.onGet('/api/domain/detail').reply(200, mockData);

    const wrapper = mount(DomainDetailPage);
    await flushPromises();

    /* default mode */

    // verbose switch is off
    let verboseSwitch = wrapper.find('#verbose-view');
    expect(verboseSwitch.exists()).toBeTruthy();
    expect(verboseSwitch.classes()).not.contain('is-on');

    // state flags contains "green" items
    let greenStateFlags = wrapper.findAll('.StateFlag.is-active');
    expect(greenStateFlags.length).greaterThan(0);

    // state flags contains no "red" items
    let redStateFlags = wrapper.findAll('.StateFlag:not(.is-active)');
    expect(redStateFlags.length).toEqual(0);

    // administrative contacts exist
    let contacts = wrapper
      .findAll('.DataBox-header')
      .filter((item) => 'Administrative contacts:' === item.text());
    expect(contacts.length).toEqual(1);

    // detailed administrative contacts dont exist
    let contactDetails = wrapper
      .findAll('.DataBox-header')
      .filter((item) => 'Administrative contact:' === item.text());
    expect(contactDetails.length).toEqual(0);

    // toggle verbose mode
    await verboseSwitch.trigger('click');

    /* verbose mode */

    // verbose switch is on
    verboseSwitch = wrapper.find('#verbose-view');
    expect(verboseSwitch.classes()).contain('is-on');

    // state flags contains "green" items
    greenStateFlags = wrapper.findAll('.StateFlag.is-active');
    expect(greenStateFlags.length).greaterThan(0);

    // state flags contains "red" items too
    redStateFlags = wrapper.findAll('.StateFlag:not(.is-active)');
    expect(redStateFlags.length).greaterThan(0);

    // administrative contacts dont exist
    contacts = wrapper
      .findAll('.DataBox-header')
      .filter((item) => 'Administrative contacts:' === item.text());
    expect(contacts.length).toEqual(0);

    // detailed administrative contacts exist
    contactDetails = wrapper
      .findAll('.DataBox-header')
      .filter((item) => 'Administrative contact:' === item.text());
    expect(contactDetails.length).toEqual(2);

    // toggle verbose mode again
    await flushPromises();
    await verboseSwitch.trigger('click');

    /* default mode again - simple check */
    verboseSwitch = wrapper.find('#verbose-view');
    expect(verboseSwitch.classes()).not.contain('is-on');
    greenStateFlags = wrapper.findAll('.StateFlag.is-active');
    expect(greenStateFlags.length).greaterThan(0);
    redStateFlags = wrapper.findAll('.StateFlag:not(.is-active)');
    expect(redStateFlags.length).toEqual(0);
  });

  it('should show secret password', async () => {
    mock.onGet('/api/domain/detail').reply(200, mockData);

    const spy = vi.spyOn(window, 'alert');
    expect(spy).not.toBeCalled();

    const wrapper = mount(DomainDetailPage);
    await flushPromises();

    const passwordButtons = wrapper.findAll('.Button');
    expect(passwordButtons.length).toEqual(1);

    // trigger action
    await passwordButtons[0].trigger('click');

    expect(spy).toBeCalledTimes(1);
    expect(spy).lastCalledWith('secret password');
  });
});
