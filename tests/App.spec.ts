import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import App from '@/entrypoints/popup/App.vue';
import { forecastResponse } from './fixtures';

beforeEach(() => {
  fakeBrowser.reset();
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: async () => forecastResponse }),
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('popup App', () => {
  it('shows the weather for the default place with the Open-Meteo credit', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Las Vegas');
    expect(wrapper.find('a[href="https://open-meteo.com/"]').exists()).toBe(true);
    expect(document.documentElement.getAttribute('theme')).toBe('day');
    wrapper.unmount();
  });

  it('switches to settings and back', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();

    await wrapper.find('[aria-label="Settings"]').trigger('click');
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Settings');
    expect(document.documentElement.getAttribute('theme')).toBe('settings');

    await wrapper.find('[aria-label="Back to weather"]').trigger('click');
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Las Vegas');
    wrapper.unmount();
  });
});
