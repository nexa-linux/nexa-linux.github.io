---
title: "A CLI Built Around Plans, Profiles and Recorded Outcomes"
subtitle: "The early Nexa command-line milestone connects the resolver and backend layers while making operations inspectable."
description: "Nexa’s CLI development brings together dependency planning, profile reconciliation, transactional execution and a persistent operation history."
date: 2026-12-07
category: Development
author: Nexa Linux Team
status: published
featured: false
---

## Turning components into user workflows

A set of libraries becomes useful when it can explain what it intends to do. The early CLI milestone introduced the `nexa` command and connected it to package information, backend checks and plan-oriented operations. The resolver works with dependency order and conflicts; profiles provide a place to compare intended and observed state; the transaction engine is designed to prepare work before applying a profile change.

Nexa also gained a persistent history store and recovery handling for operations interrupted by a stopped process. Tests exercise normal outcomes and failure paths so an attempted change is not automatically reported as successful just because a subprocess returned.

## Explicit limits

The codebase’s commands and capabilities continue to evolve. This milestone describes repository implementation and tests, not a supported public binary or a promise that all backends can safely perform every operation. Check current documentation before relying on an individual command or backend.

The work can be followed in the [CLI introduction](https://github.com/animesao/nexa/commit/c28853f), the [transaction engine](https://github.com/animesao/nexa/commit/3d9513e), and the [resolver and profile work](https://github.com/animesao/nexa/commit/b67dacd).

**Status:** CLI and core workflow components are under active development; no stable release is claimed.
