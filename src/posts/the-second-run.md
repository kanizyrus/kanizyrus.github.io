---
title: "The second run is the one I care about"
date: 2026-12-11
excerpt: "A small test for an AI workflow: hand it to another engineer and see what they need from you."
category: AI
readTime: "2 min read"
layout: post.njk
permalink: /essays/{{ page.fileSlug }}/
---

When I build an AI-assisted workflow, the first run has an unfair advantage. I know which folder to open. I remember the instruction I gave the assistant twenty minutes ago. If the answer looks odd, I know which bit of context it probably missed. None of that knowledge shows up in the demo.

The run I care about is the next one, when another engineer sits down with the repository and a fresh session.

Take a small job like drafting release notes. I’d give that engineer a commit range and ask for a draft that a release manager could check. Then I’d try to keep quiet. If I have to point out where we record a rollback, that interruption tells me something specific. A rule I thought the workflow knew was still sitting in my head.

I’d keep the first awkward result. A draft that confidently announces a feature we reverted makes a better example than another polished success. Give the workflow that same commit range after the next change. Can the reviewer see the revert? Can they reach the supporting commit without having to trust the summary?

This is the part of product development I enjoy. A colleague’s question becomes a clearer input. A bad output becomes a small test. The next engineer gets to spend their attention on whether the release note makes sense to a reader.

Before I add another agent or another tool, I want to learn what happens when I leave the room.
