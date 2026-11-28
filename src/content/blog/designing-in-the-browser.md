---
title: Designing in the browser
description: Why I moved most of my design work out of static mockups and into real code — and what I learned.
date: 2026-10-14
tags: [design, process]
---

For years my process was the same: sketch, mock it up in a design tool, then rebuild the whole thing in code. Somewhere along the way I realised the second step was where most of the *real* decisions happened.

## Static mockups lie a little

A mockup is a single frame of a living thing. It doesn't know about slow networks, long names, tiny screens or someone zooming to 200%. The browser does.

## What changed

I still sketch. But now I go from sketch to code much sooner, and I let the material — HTML, CSS, real content — push back on my ideas.

```css
:root {
  --step-0: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --step-5: clamp(2.8rem, 2rem + 4vw, 5.5rem);
}
```

Fluid type scales like the one above are a good example: they're almost impossible to communicate in a static file, but trivial to *feel* in a browser.

> The best design tool is the one closest to the final medium.

## Takeaways

1. Get to real content early.
2. Design the states, not the screens.
3. Keep a scratch file around for experiments.
