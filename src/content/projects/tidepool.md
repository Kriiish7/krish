---
title: Tidepool
summary: Realtime collaborative whiteboard with conflict-free syncing and a tiny footprint.
year: 2025
role: Engineering
stack: [React, CRDTs, WebSockets, Rust]
repo: https://github.com/kriiish7
colors: ['#2f6bff', '#9fc0ff']
featured: true
order: 2
---

## Overview

Tidepool is an experiment in building collaborative software that works just as well offline as it does online. Every change is a CRDT operation, so edits merge cleanly no matter the order they arrive in.

## Highlights

- Custom Rust sync server compiled to a single 4MB binary
- Canvas renderer that stays at 60fps with thousands of shapes
- Presence cursors and follow-mode for pairing sessions
