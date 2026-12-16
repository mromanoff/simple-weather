import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import WindDirection from '@/components/WindDirection.vue';
import WeatherView from '@/components/WeatherView.vue';
import { compassDirection, compassWords } from '@/utils/format';
import { weather } from './fixtures';

/**
 * The wind convention, written down so it is decided once (DESIGN.md "Wind direction"):
 *  - `degrees` is where the wind comes FROM, clockwise from north (meteorology; Open-Meteo).
 *  - The compass letters and the spoken text name that source: 270° is "W", a west wind.
 *  - The row is labelled "Wind from", so the letters read as a source.
 *  - The arrow points where the wind is GOING, the opposite bearing.
 */
const mountWind = (degrees: number) => mount(WindDirection, { props: { degrees, speed: '7 mph' } });

/** Compass bearing the right-pointing arrow ends up facing: east (90°) turned clockwise. */
const arrowBearing = (degrees: number) => {
  const turn = Number(
    /rotate\((-?[\d.]+)deg\)/.exec(mountWind(degrees).get('svg').attributes('style')!)![1],
  );
  return (90 + turn) % 360;
};

describe('wind direction convention', () => {
  it('names the source: letters and spoken text agree on where the wind comes from', () => {
    expect([0, 90, 180, 270].map(compassDirection)).toEqual(['N', 'E', 'S', 'W']);
    expect([0, 90, 180, 270].map(compassWords)).toEqual(['north', 'east', 'south', 'west']);
    expect(mountWind(200).get('.visually-hidden').text()).toBe('south-southwest, 7 mph');
  });

  it.each([0, 45, 90, 135, 180, 200, 225, 270, 315, 359])(
    'points the arrow the way the wind is going: from %i° it faces the opposite bearing',
    (from) => {
      expect(arrowBearing(from)).toBe((from + 180) % 360);
    },
  );

  it.each([
    [0, 180, 'down: a north wind blows south'],
    [90, 270, 'left: an east wind blows west'],
    [180, 0, 'up: a south wind blows north'],
    [270, 90, 'right: a west wind blows east'],
  ])('from %i° the arrow faces %i°, %s', (from, bearing) => {
    expect(arrowBearing(from)).toBe(bearing);
  });

  it('labels the row "Wind from" so the letters read as a source', () => {
    const wrapper = mount(WeatherView, { props: { weather, status: 'ready' } });
    const labels = wrapper.findAll('dt').map((dt) => dt.text());
    expect(labels).toContain('Wind from');
    expect(labels).not.toContain('Wind');
  });
});
