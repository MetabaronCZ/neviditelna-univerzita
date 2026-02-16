import { createApp } from 'vue';
import I18NextVue from 'i18next-vue';
import { VueQueryPlugin } from '@tanstack/vue-query';
import i18next from 'i18next';

import { i18n } from 'localization';
import { router } from 'modules/router';
import { Logger } from 'modules/logger';

// global styles
import 'styles/global.scss';

import App from 'components/App.vue';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Could not render app: Invalid HTML structure');
}
i18n
  .then(() => {
    const app = createApp(App);
    app.use(I18NextVue, { i18next });
    app.use(router);
    app.use(VueQueryPlugin);
    app.mount(container);
  })
  .catch(Logger.error);
