import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import WindDirection from '@/components/WindDirection.vue';

const rotation = (degrees: number) =>
  mount(WindDirection, { props: { degrees, speed: '7 mph' } })
    .get('svg')
    .attributes('style');

describe('WindDirection', () => {
  it('points the arrow where the wind blows to', () => {
    // From the north (0°) blows south: the right-pointing arrow turned 90° clockwise points down.
    expect(rotation(0)).toContain('rotate(90deg)');
    // From the west (270°) blows east: no turn from the right-pointing arrow (360°).
    expect(rotation(270)).toContain('rotate(360deg)');
  });

  it('says where the wind comes from, whichever way the arrow points', () => {
    const wrapper = mount(WindDirection, { props: { degrees: 200, speed: '7 mph' } });
    expect(wrapper.get('.visually-hidden').text()).toBe('from the south-southwest, 7 mph');
    expect(rotation(90)).toContain('rotate(180deg)');
  });
});
