import { reactive } from 'vue';
import { UserData } from '@project/api-types';

interface AppContext {
  user: UserData | null;
}

export const context = reactive<AppContext>({
  user: null,
});
