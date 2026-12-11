---
title: "Where a release waits"
date: 2026-12-11
excerpt: "A release-manager’s exercise for finding the hours that disappear between a finished change and a deployment."
category: Engineering
readTime: "2 min read"
layout: post.njk
permalink: /essays/{{ page.fileSlug }}/
---

A green build answers one question. The code passed the checks we asked it to pass. It doesn’t tell me whether anyone knows who can give the next answer.

I work on both sides of that gap. As a developer, I can finish a change and move on to another ticket. As a release manager, I still need to know whether that change belongs in this release and what to do if it misbehaves. Both views can be accurate on the same afternoon.

Here’s an exercise I’d use with a team. Pick one recently shipped change. On a sheet of paper, write down when review was requested, when it finished, when the build passed, and when the change reached users. Beside each gap, write the question that was open at the time. Leave a blank wherever nobody remembers.

Suppose a build passed on Tuesday and shipped on Thursday. Two days looks like a single delay on a chart. On paper, it might turn out that someone spent an hour checking a dependency, then waited a day for a decision that another person on the team was already entitled to make. Speeding up the build would barely touch that second interval.

As a chapter lead, I’d start with the blank that caused the most chasing. Could the person finishing review name the next decision and its owner? Try that on the next release and ask the engineer who had to follow it through whether it helped.

I like this exercise because the paper is cheap, and because someone usually remembers a detail the ticket never captured. That detail is often where I’d start working.
