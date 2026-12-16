import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import LocationSearch from '@/components/LocationSearch.vue';
import WelcomeView from '@/components/WelcomeView.vue';
import { placeItem } from '@/utils/settings';
import { lasVegas, mockGeolocation } from './fixtures';

describe('WelcomeView', () => {
  it('labels the divider between the two ways to choose a place', () => {
    const wrapper = mount(WelcomeView);
    expect(wrapper.get('[role="separator"]').text()).toBe('or');
  });

  it('makes Use my location the one filled action', () => {
    expect(mount(WelcomeView).get('.LocateButton--primary').classes()).toContain('button-primary');
  });

  it('announces a location error as an alert', async () => {
    mockGeolocation({ code: 1 });
    const wrapper = mount(WelcomeView);
    await wrapper.get('.LocateButton--primary').trigger('click');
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
