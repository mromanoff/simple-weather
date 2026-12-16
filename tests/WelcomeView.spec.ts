import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import LocationSearch from '@/components/LocationSearch.vue';
import WelcomeView from '@/components/WelcomeView.vue';
import { placeItem } from '@/utils/settings';
import { lasVegas } from './fixtures';

beforeEach(() => fakeBrowser.reset());
afterEach(() => vi.unstubAllGlobals());

describe('WelcomeView', () => {
  it('labels the divider between the two ways to choose a place', () => {
    const wrapper = mount(WelcomeView);
    expect(wrapper.get('[role="separator"]').text()).toBe('or');
  });

  it('announces a location error as an alert', async () => {
    vi.stubGlobal('navigator', {
      ...navigator,
      geolocation: {
        getCurrentPosition: (_: unknown, fail: (e: unknown) => void) => fail({ code: 1 }),
      },
    });
    const wrapper = mount(WelcomeView);
    await wrapper.get('.WelcomeView-locate').trigger('click');
    await flushPromises();
    expect(wrapper.get('[role="alert"]').text()).toContain('Location access is off');
  });

  it('says so when the chosen city cannot be saved', async () => {
    vi.spyOn(placeItem, 'setValue').mockRejectedValue(new Error('quota'));
    const wrapper = mount(WelcomeView);
    wrapper.findComponent(LocationSearch).vm.$emit('select', lasVegas);
    await flushPromises();
    expect(wrapper.get('[role="alert"]').text()).toContain('Couldn’t save your city');
  });
});
