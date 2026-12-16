<!-- Added in 2026: the 2019 set had no snow icon. Same cloud and animation classes as rain.vue. -->
<template>
  <svg width="100%" height="100%" viewBox="0 0 512 512">
    <defs>
      <g id="flake" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round">
        <line x1="0" y1="-13" x2="0" y2="13" />
        <line x1="-11.3" y1="-6.5" x2="11.3" y2="6.5" />
        <line x1="-11.3" y1="6.5" x2="11.3" y2="-6.5" />
      </g>
    </defs>
    <g class="cloudy">
      <path
        fill="#E3E3FF"
        d="M411.373,191.969c-2.736,0-5.41,0.256-8.012,0.722v-0.173c0.908-5.187,1.41-10.51,1.41-15.956c0-50.764-41.155-91.915-91.915-91.915c-39.629,0-73.397,25.079-86.307,60.231c-1.39-0.084-2.788-0.142-4.2-0.142c-26.257,0-49.011,14.909-60.301,36.719c-2.472-0.372-5.003-0.566-7.577-0.566c-27.984,0-50.665,22.677-50.665,50.663c0,27.979,22.681,50.665,50.665,50.665v0.257h248.893v-0.721c2.601,0.466,5.275,0.721,8.011,0.721c24.991,0,45.253-20.261,45.253-45.251C456.626,212.232,436.364,191.969,411.373,191.969z"
      />
    </g>
    <g class="rain5"><use href="#flake" x="132" y="296" /></g>
    <g class="rain"><use href="#flake" x="195" y="345" /></g>
    <g class="rain2"><use href="#flake" x="242" y="310" /></g>
    <g class="rain3"><use href="#flake" x="300" y="352" /></g>
    <g class="rain3"><use href="#flake" x="365" y="292" /></g>
    <ellipse class="shadow" opacity="0.2" cx="257" cy="480" rx="154.5" ry="15.5" />
  </svg>
</template>
