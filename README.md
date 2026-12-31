# AI strategy and software architecture

I lead R&D at [On Page®](https://onpage.it), where my team of five builds a **product information management (PIM) system**. I design how AI assistants read and update product data.

I’ve been building software since 2012 and still write code in PHP and Laravel. I also help teams decide which tasks to delegate to AI and how to check the results.

<div align="center">

[Engineering](#leading-the-team) · [Training](#ai-training-at-work) · [AI strategy](#where-to-invest-in-ai)

![A computer, a team around a table and an office building connect software development, training and AI strategy.](./art/path.png)

[Projects](#public-projects) · [Skills](#technical-skills) · [Articles](#articles) · [Contact](#get-in-touch)

</div>

## Leading the team

I set our annual R&D goals with the CEO. I work with Product and Business to decide what to build next.

Our team decides which tasks to delegate to coding agents and how to review their work. I configure our repositories so the agents can find the project context, our coding conventions and the checks to run.

## Where to invest in AI

An assistant can draft a product description in seconds. I look at **how long it takes to publish an accurate page**, including the time spent checking specifications and correcting errors.

Before a pilot, I ask the people who manage the catalogue how much time we’d need to save to justify the cost.

## An assistant for the product catalogue

If you can read a product record but can’t edit it, your AI assistant must respect the same restriction.

I worked on the **Model Context Protocol (MCP)** server that connects Claude and ChatGPT to On Page®. The server checks whether the assistant has access to the editing tool and whether the user can change that record.

<p align="center">
  <img src="./art/catalogue.png" width="420" alt="A sales assistant and a website chatbot reach the same product catalogue through an MCP server with different permissions." />
</p>

[How the On Page® integration works](https://onpage.it/blog/saas-compatibile-con-mcp-come-on-page-integra-lai-nel-pim/) (in Italian)

## AI training at work

I help people who are new to AI check an answer against its source. Try it with these meeting notes.

| Meeting notes | AI summary |
| --- | --- |
| “If the client confirms, we’ll start on Wednesday.” | “The project starts on Wednesday.” |

<details>
<summary><strong>Is the start date confirmed?</strong></summary>

The date is still tentative. The summary left out **if**, and the notes don’t say whether the client has confirmed.

A more accurate summary would be “The project is due to start on Wednesday if the client confirms.”

</details>

## Technical skills

I use **LangChain** and **LangGraph** to build workflows for AI agents. I keep access checks in the application so I can switch models without changing who can read or edit a record.

<details>
<summary>Tools and practices I use</summary>

| Area | Tools and practices |
| --- | --- |
| Agentic workflows | LangChain, LangGraph, Neuron AI for PHP, Vercel AI SDK |
| AI integrations | Model Context Protocol (MCP), retrieval-augmented generation (RAG) |
| Coding agents | Claude Code, Codex |
| Architecture | Modular design, domain-driven design, Clean Architecture |
| Backend | PHP, Laravel, Symfony, Node.js, Python |
| Frontend | TypeScript, JavaScript, React, Next.js, Tailwind CSS |
| Data | PostgreSQL, Redis, SQLite |
| Infrastructure | AWS, Vercel, Docker, Linux |
| Testing and UI | Playwright, Vitest, Storybook |
| Team practices | Code reviews, pair programming, continuous integration and delivery (CI/CD) |
| Experiments | Early experiments with Rust |

</details>

## Public projects

### [Agent Journal](https://github.com/MatteoVincenti/agent-journal)

If I fix a bug with Claude Code today, I want Codex to know why I chose that fix when I pick up the work tomorrow.

I built Agent Journal so Claude Code, Codex and GitHub Copilot CLI can share notes in plain Markdown. You decide which lessons to keep and which rules to approve.

<p align="center">
  <img src="./art/journal.png" width="460" alt="A coding agent records an approved note asking the next agent to run a simulation before uploading files." />
</p>

[See how it works](https://matteovincenti.github.io/agent-journal/) · [Set it up](https://github.com/MatteoVincenti/agent-journal#set-it-up-with-your-agent)

### [LogService](https://github.com/MatteoVincenti/log-service-js)

A TypeScript library for routing log messages. You can switch destinations without changing the code that produces the messages.

### [Pi System Monitor](https://github.com/MatteoVincenti/pi-system-monitor)

A Docker setup that brings Raspberry Pi and Linux logs and metrics into Grafana. The dashboards help you check whether high CPU usage or low memory is slowing a device down.

## Articles

- [Build your first MCP server in TypeScript](https://www.matteovincenti.com/en/blog/mcp-server-tools-skills-guide) and connect it to Claude Code or Codex.
- [Write and test a skill for Claude Code or Codex](https://www.matteovincenti.com/en/blog/optimise-skills-claude-codex) that distinguishes the deadline for a quote from the deadline for the work.

## Questions

<details>
<summary>When would you stop an AI pilot?</summary>

If quality stays the same and reviewing the output takes up all the time saved, I’d narrow the pilot to work that’s easier to verify. If the cost still outweighs the benefit, I’d stop.

</details>

<details>
<summary>Which decisions should stay in the software?</summary>

AI can help read a purchase request. If every purchase above a certain amount needs approval, the application should check the amount and enforce that rule.

</details>

## Get in touch

You can [reach me on LinkedIn](https://www.linkedin.com/in/matteo-vincenti/) to discuss AI strategy, software architecture or training for your team.

[matteovincenti.com](https://www.matteovincenti.com/en) · [Back to the top](#ai-strategy-and-software-architecture)
