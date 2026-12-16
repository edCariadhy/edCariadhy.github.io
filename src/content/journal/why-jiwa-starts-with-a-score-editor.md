---
title: "Why jiwa Starts With a Score Editor"
description: "My thought process on setting up agentic score editor/builder"
pubDate: 2026-12-16
series: jiwa
tags: ["music", "software-design", "agents"]
draft: false
---

It was a few months ago, when I started to use Gemini to generate a song for my wife's birthday. I prompted Gemini a few times until it got it right and then I got a 30s ballad for her. That prompting and describing the music to an AI took me back to my experience of composing / arranging music scores for my college faculty choir club. 

Back then, I wrote scores with Sibelius, translating Indonesian style numbered musical notation to a standard staff score so it could be played back for reference. I also did a few music arrangements for fun back then and made pop songs into SATB scores and imagined if the score would be played by my choir someday. Well, it never was, haha. That interaction with Gemini brought me a nostalgic feeling of what my activity was back then, juggling between choir practices and doing my study in computer science. 

Being a software engineer now I was hit by an epiphany when I saw the resemblance between music scores and code, and realized we do not have agentic music scoring; I know there is Suno, during the time of writing it's an audio-first AI generator that later expanded into a full DAW and [Musio](https://musio.com) is also a DAW; both come from an audio-first perspective.

I noticed there is a lack of agentic tools for music composition of live performance like choir or orchestra. Hence I got the idea to create a score-writing software that incorporates an LLM like Windsurf, or AGY. However, compared to agentic IDEs, notation writing does not have an equivalent to fork. 

So compared to code, a score is a procedural sequence of what to play in parallel. This also adds the challenge of engraving a score. I constantly needed to re-align the notes or re-hear if they sounded correct. This is the hard part: for code we can compile it, but music is less deterministic. We must hear and feel the output, and diffing does not work here. 

I came to the conclusion that the proper journey is to start by building the score editor first, and later have a symbolic AST for machines and agents to interact with. And with this agentic era, I plan to set up a software factory to build this. 

This goal might be a long road that needs a lot of iteration, so I'm thinking about the foundation of good software here. Similar to implementing a distributed system, I was thinking about what the building blocks are. The foundation must be a normal, working music engraver; then we can add an agent on top. This is foundationally needed because the harness needs feedback from the engine without relying on an LLM to understand music.

This blog will be the journal log of how I build this. I'm not sure whether this will be finished or not but let's hope so, #fingers-crossed. Next, I will focus on designing the score editor with an AI agent to help me. 

![Phase 1 score editor boundary and future agentic architecture sketch](../../assets/sketches/jiwa-phase1-boundary.png)

<details>
<summary>Diagram transcript</summary>

- **Phase 1:** `Editor UI` ↔ `SVG Render of score` ↔ `Score-Core (pure music domain)` ↔ `fs` and `Playback / output`.
- **In between:** Proper music features — multi-voice engraving, different clef, dynamics, MIDI variation.
- **Later (Agentic):** `Editor` ↔ `SVG` ↔ `Score-Core` (`Fs`, `PB`), plus `Rex` ↔ `MCP` ↔ `Score-Core` (for local agent seamless integration) and `Score-Core` → `LLM Gateway` (for native agent LLM API call).

</details>
