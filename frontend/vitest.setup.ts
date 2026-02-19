import { vi } from 'vitest';
import i18next from 'i18next';
import I18NextVue from 'i18next-vue';
import { config } from '@vue/test-utils';
import { VueQueryPlugin } from '@tanstack/vue-query';

import { context } from 'store';
import { router } from 'modules/router';

// init text localization
import 'localization';

// mock logged user
context.user = { name: 'Jan Musílek', role: 'admin' };

// set VUE wrapper plugins
config.global.plugins = [[I18NextVue, { i18next }], VueQueryPlugin, router];

// define window.alert method (missing in JSDOM)
window.alert = vi.fn();
