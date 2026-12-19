/* Christmas Live: the carriage wheels slow down and stop with the train (Dec 18 2026).

   Matt: "improve the glitchiness of the wheels on the train when they clickk into a city and the wheels keep
   spinning". When a city is chosen the row of video carriages rolls in from the right over 1.3 seconds, braking as it
   comes (the globe's rgarr, cubic-bezier(.16,.84,.24,1)). The wheels were on a different clock: two turns at a steady
   speed, 1.1 seconds, on every one of the 60 wheels in the row. So for the last half second the carriages were all but
   standing still while their wheels were still turning at full speed, then stopped dead; and a phone was turning 60
   gradient discs at once, most of them off screen.

   Now, with the same 1.3 seconds and the same braking curve as the carriages:
   - the wheels turn fast as the train comes in, slow as it slows and stop the moment it stops;
   - they turn the way a train rolling in from the right turns them (the old rule turned them the other way);
   - only the first 8 carriages' wheels turn (16 wheels). Those are the only ones that pass through the screen on the
     way in; the rest arrive off to the right, out of sight.
   Measured on the live page at phone size: wheels turning 60 -> 16, and they stopped with the carriages (before: about
   180 ms earlier, at full speed, with the train still creeping).

   The globe's own rules still win where they should: nothing turns for someone who asked for reduced motion or pressed
   Pause motion (.rg.still). This is a style rule beside the globe; rally-social's embed.js is not changed. */
export const LW_CSS = '<style id="rtt-lw-css">'
  + "@keyframes rtt-wh{from{transform:rotate(1080deg)}to{transform:rotate(0)}}"
  + "@media (prefers-reduced-motion:no-preference){.rg:not(.still) .wall.in .tile:nth-child(-n+8) .wh{animation:rtt-wh 1.3s cubic-bezier(.16,.84,.24,1) 1 both}}"
  + ".rg .wall.in .tile:nth-child(n+9) .wh{animation:none}"
  + "</style>";

export function liveWheels(html) {
  const out = String(html);
  if (out.includes('id="rtt-lw-css"')) return out;
  const h = out.indexOf("</head>");
  return h > 0 ? out.slice(0, h) + LW_CSS + out.slice(h) : out;
}
