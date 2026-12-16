import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { Transition } from 'vue';
import { beforeEach, describe, expect, it } from 'vitest';
import LocationSearch from '@/components/LocationSearch.vue';
import App from '@/entrypoints/popup/App.vue';
import { placeItem } from '@/utils/settings';
import { forecastResponse, lasVegas, mockFetch } from './fixtures';

let fetch: ReturnType<typeof mockFetch>;
beforeEach(() => {
  fetch = mockFetch(forecastResponse);
});

describe('popup App', () => {
  it('asks for a place on first run, then shows its weather', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Where’s your weather?');
    expect(wrapper.find('[aria-label="Settings"]').exists()).toBe(false);
    expect(fetch).not.toHaveBeenCalled();

    wrapper.findComponent(LocationSearch).vm.$emit('select', lasVegas);
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Las Vegas');
    expect(await placeItem.getValue()).toEqual(lasVegas);
    wrapper.unmount();
  });

  it('shows the weather for the saved place', async () => {
    await placeItem.setValue(lasVegas);
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Las Vegas');
    // CC BY 4.0: the credit link sits with the data it credits.
    expect(wrapper.find('a[href="https://open-meteo.com/"]').exists()).toBe(true);
    expect(document.documentElement.getAttribute('theme')).toBe('day');
    wrapper.unmount();
  });

  it('moves focus to the new screen’s heading when a screen opens', async () => {
    await placeItem.setValue(lasVegas);
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();
    // Test Utils stubs Transition, so fire the hook it would call once the screen has entered.
    (wrapper.findComponent(Transition) as unknown as VueWrapper).vm.$emit(
      'after-enter',
      wrapper.find('main > *').element,
    );
    expect(document.activeElement).toBe(wrapper.find('h1').element);
    wrapper.unmount();
  });

  it('switches to settings and back', async () => {
    await placeItem.setValue(lasVegas);
    const wrapper = mount(App, { attachTo: document.body });
    await flushPromises();

    await wrapper.find('[aria-label="Settings"]').trigger('click');
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Settings');
    // Open-Meteo is CC BY 4.0: its credit lives on the settings screen.
    expect(wrapper.find('a[href="https://open-meteo.com/"]').exists()).toBe(true);
    expect(document.documentElement.getAttribute('theme')).toBe('settings');

    await wrapper.find('[aria-label="Back to weather"]').trigger('click');
    await flushPromises();
    expect(wrapper.find('h1').text()).toBe('Las Vegas');
    wrapper.unmount();
  });
});
