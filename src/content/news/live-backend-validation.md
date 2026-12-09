---
title: "Testing Package Operations Against Real Managers"
subtitle: "Isolated container checks exercise install, verification, update, upgrade and removal workflows."
description: "Nexa’s live-validation milestone tests routed package operations against real apt, dnf, pacman, zypper and apk managers, while documenting release limitations."
date: 2026-12-08
category: Technology
author: Nexa Linux Team
status: published
featured: false
---

## Beyond mocked command output

For its cross-distribution work, Nexa added a live CI matrix that runs inside disposable distribution containers. The checks compare Nexa’s results with the package manager’s own installed-package listing, test dry-run behavior, verify ownership and removal, and exercise metadata refresh and upgrade reporting. The upstream report records six jobs across Debian, Ubuntu, Fedora, Arch, Alpine and openSUSE environments.

This is meaningful validation of selected workflows, not a claim of universal compatibility. It is limited to the environments and operations named by the report, and it does not substitute for broader use across real machines, desktop configurations or every supported package source.

## Release work remains separate

The repository also contains release-engineering automation to build artifacts and generate checksums and an SBOM. The report is explicit that CI does not sign or publish these artifacts. There is no public stable Nexa binary release being announced here.

Review the [live lifecycle tests](https://github.com/animesao/nexa/commit/9ff77fe), the [six-manager validation update](https://github.com/animesao/nexa/commit/93502a3), and the [upstream validation report](https://github.com/animesao/nexa/blob/main/REPORT-LIVE.md).

**Status:** documented CI validation exists for named manager workflows; artifacts are not published from this release pipeline.
