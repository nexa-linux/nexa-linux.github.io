---
title: "A First Source-Adapter Layer for Nexa"
subtitle: "Nexa begins treating package sources as distinct, inspectable providers—with their own capabilities and trust status."
description: "A multi-source development update covering adapters for Nixpkgs, the AUR, GitHub Releases and Nexa catalogues, with clear limits on what is implemented."
date: 2026-12-08
category: Development
author: Nexa Linux Team
status: published
featured: false
---

## Source identity and capabilities

A new source layer gives Nexa a common way to describe where package candidates come from and what each provider can actually do. Source-qualified identifiers help distinguish packages with the same name from different ecosystems. The CLI work adds commands to list sources, inspect their capabilities and search them while reporting unavailable providers separately.

The repository adds adapters for Nixpkgs, the Arch User Repository, GitHub Releases and Nexa catalogues. The code includes checks such as digest verification, cautious release-asset selection and an AUR review path. Each adapter’s status remains qualified: the upstream report describes these integrations as partial and notes that much of their testing uses scripted runners or fixtures rather than live services.

## Not a unified install path yet

This milestone does **not** mean Nexa can install, remove or upgrade arbitrary packages from every source. The upstream status report explicitly lists unified cross-source installation, clean-chroot AUR builds, safe archive extraction, catalogue index generation and several other capabilities as not implemented. No live Nexa catalogue is being announced.

Read the [source-layer implementation](https://github.com/animesao/nexa/commit/929523d), the [source CLI](https://github.com/animesao/nexa/commit/be83ac2), and the detailed [source status report](https://github.com/animesao/nexa/blob/main/docs/sources/status.md).

**Status:** source abstractions and four adapter prototypes are present; cross-source installation remains unfinished.
