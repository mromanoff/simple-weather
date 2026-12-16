import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import App from '@/entrypoints/popup/App.vue';

describe('popup App', () => {
  it('renders the title and the Open-Meteo credit', () => {
    const wrapper = mount(App);
    expect(wrapper.find('h1').text()).toBe('Simple Weather');
    expect(wrapper.find('a[href="https://open-meteo.com/"]').exists()).toBe(true);
  });
});
