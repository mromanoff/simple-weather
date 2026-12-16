<script setup lang="ts">
import { computed, onScopeDispose, ref, useId, watch } from 'vue';
import { searchCities, type Place } from '@/utils/api';
import { failureKind } from '@/utils/network';

defineProps<{ placeholder: string }>();
const emit = defineEmits<{ select: [place: Place] }>();

const id = useId();
const query = ref('');
const results = ref<Place[]>([]);
const state = ref<'idle' | 'searching' | 'done' | 'error'>('idle');
const failure = ref<'offline' | 'service'>('service');
const active = ref(-1);
let timer: ReturnType<typeof setTimeout> | undefined;
let controller: AbortController | undefined;

const open = computed(() => state.value === 'done' && results.value.length > 0);
const status = computed(() => {
  if (state.value === 'error')
    return failure.value === 'offline'
      ? 'You’re offline. Connect to the internet, then edit the text to retry.'
      : 'Search is unavailable right now. Edit the text to retry.';
  if (state.value !== 'done') return '';
  const n = results.value.length;
  return n
    ? `${n} ${n === 1 ? 'city' : 'cities'} found`
    : 'No matching cities. Check the spelling.';
});

const label = (p: Place) => [p.name, p.region, p.country].filter(Boolean).join(', ');

watch(query, (text) => {
  clearTimeout(timer);
  controller?.abort();
  active.value = -1;
  // The geocoder returns nothing for fewer than 2 characters.
  if (text.trim().length < 2) {
    state.value = 'idle';
    results.value = [];
    return;
  }
  // Close the old suggestions now: they no longer match the text and must not be selectable.
  state.value = 'searching';
  timer = setTimeout(async () => {
    const { signal } = (controller = new AbortController());
    try {
      results.value = await searchCities(text.trim(), signal);
      state.value = 'done';
    } catch {
      if (signal.aborted) return;
      failure.value = failureKind();
      state.value = 'error';
    }
  }, 300);
});

onScopeDispose(() => {
  clearTimeout(timer);
  controller?.abort();
});

function choose(place: Place) {
  emit('select', place);
  query.value = '';
}

function onKeydown(event: KeyboardEvent) {
  // Enter confirms an IME candidate (e.g. Japanese city names); it must not pick a suggestion.
  if (event.isComposing) return;
  const n = results.value.length;
  if (!open.value) {
    // Reopen suggestions hidden by Escape.
    if (event.key === 'ArrowDown' && n > 0 && state.value === 'idle') state.value = 'done';
    return;
  }
  if (event.key === 'ArrowDown') active.value = (active.value + 1) % n;
  else if (event.key === 'ArrowUp') active.value = active.value <= 0 ? n - 1 : active.value - 1;
  else if (event.key === 'Enter' && active.value >= 0) choose(results.value[active.value]!);
  else if (event.key === 'Escape') {
    state.value = 'idle';
    active.value = -1;
  } else return;
  event.preventDefault();
}
</script>

<template>
  <div class="LocationSearch">
    <label class="field-label" :for="`${id}-input`">Search by city name</label>
    <input
      :id="`${id}-input`"
      v-model="query"
      class="LocationSearch-input"
      type="search"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      :aria-expanded="open"
      :aria-controls="`${id}-list`"
      :aria-activedescendant="active >= 0 ? `${id}-option-${active}` : undefined"
      :placeholder="placeholder"
      @keydown="onKeydown"
    />
    <Transition name="LocationSearch-reveal">
      <ul v-show="open" :id="`${id}-list`" class="LocationSearch-list" role="listbox">
        <li
          v-for="(place, i) in results"
          :id="`${id}-option-${i}`"
          :key="`${place.latitude},${place.longitude}`"
          class="LocationSearch-option"
          :class="{ 'LocationSearch-option--active': i === active }"
          role="option"
          :aria-selected="i === active"
          @mousedown.prevent="choose(place)"
        >
          {{ label(place) }}
        </li>
      </ul>
    </Transition>
    <p class="LocationSearch-status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.LocationSearch {
  position: relative;
}

.LocationSearch-input {
  width: 100%;
  height: 52px;
  padding: var(--space--medium);
  background: var(--color--navy-raised);
  border: 1.5px solid var(--color--navy-line);
  border-radius: var(--radius);
  caret-color: var(--color--sun);
}

.LocationSearch-input:hover {
  border-color: var(--color--cream-line);
}

.LocationSearch-input::placeholder {
  color: var(--text-color);
}

.LocationSearch-input:focus::placeholder {
  color: transparent;
}

.LocationSearch-list {
  position: absolute;
  z-index: 1;
  width: 100%;
  margin: var(--space--xSmall) 0 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  background: var(--color--navy-raised);
  border: 1.5px solid var(--color--navy-line);
  border-radius: var(--radius);
}

.LocationSearch-option {
  padding: var(--space--small) var(--space--medium);
  cursor: pointer;
}

.LocationSearch-option--active,
.LocationSearch-option:hover {
  background: var(--color--tomato);
}

.LocationSearch-status {
  min-height: 1.4em;
  margin: var(--space--xSmall) 0 0;
  font-size: var(--font-size--small);
}

.LocationSearch-reveal-enter-active {
  transition:
    opacity 0.15s ease-out,
    transform 0.15s ease-out;
}

.LocationSearch-reveal-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .LocationSearch-reveal-enter-active {
    transition: none;
  }
}
</style>
