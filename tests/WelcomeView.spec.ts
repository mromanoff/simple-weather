import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import WelcomeView from '@/components/WelcomeView.vue';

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
});
