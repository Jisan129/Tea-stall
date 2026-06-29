Chamfered smoked-glass panel with neon corner registration ticks and an optional mono header (label + blinking status dot). The base container for HUD overlays.

```jsx
<HudPanel label="STALL // 04" accent="magenta" status="LIVE" scan>
  <p>…readout…</p>
</HudPanel>
```

`accent` cyan/magenta/violet/warm. `scan` adds CRT lines. Set `corners={false}` for a clean edge.
