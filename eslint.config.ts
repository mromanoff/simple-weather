import pluginVue from 'eslint-plugin-vue';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  { ignores: ['.output/**', '.wxt/**', 'node_modules/**'] },
  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  // Weather icon file names are the WMO icon keys (rain, fog, …), looked up by name.
  {
    files: ['components/icons/weather/**'],
    rules: { 'vue/multi-word-component-names': 'off' },
  },
  skipFormatting,
);
