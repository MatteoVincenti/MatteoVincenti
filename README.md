<p>
  <a href="https://www.matteovincenti.com/en">
    <picture>
      <source media="(max-width: 720px) and (prefers-color-scheme: dark)" srcset="./art/header-mobile-dark.svg">
      <source media="(max-width: 720px)" srcset="./art/header-mobile.svg">
      <source media="(prefers-color-scheme: dark)" srcset="./art/header-dark.svg">
      <img src="./art/header.svg" width="100%" alt="AI strategy and software architecture · Matteo Vincenti">
    </picture>
  </a>
</p>

I lead R&D at [On Page®](https://onpage.it). My team of five builds a **product information management (PIM) system**. I design how AI assistants read and update product data.

<div align="center">

[Projects](#selected-projects) · [AI at work](#ai-at-work) · [Skills](#technical-skills) · [Writing](#articles)

</div>

## Selected projects

<a href="https://github.com/MatteoVincenti/agent-journal"><picture><source media="(prefers-color-scheme: dark)" srcset="./art/journal-dark.svg"><img align="right" width="26%" src="./art/journal.svg" alt="Two coding agents share a note approved by the developer."></picture></a>

### [Agent Journal](https://github.com/MatteoVincenti/agent-journal)

I built Agent Journal so I can switch coding agents without explaining the same fix twice. Claude Code, Codex and GitHub Copilot CLI can read the notes I approve in **Markdown**.

[See how it works](https://matteovincenti.github.io/agent-journal/) · [Set it up](https://github.com/MatteoVincenti/agent-journal#set-it-up-with-your-agent)

<br clear="both">

<a href="https://github.com/MatteoVincenti/log-service-js"><picture><source media="(prefers-color-scheme: dark)" srcset="./art/log-service-dark.svg"><img align="right" width="26%" src="./art/log-service.svg" alt="A switch routes log entries to a chosen destination."></picture></a>

### [LogService](https://github.com/MatteoVincenti/log-service-js)

Send logs to the console during development and to a server in production. With this **TypeScript** library, you can change the destination without editing the code that writes the logs.

<br clear="both">

<a href="https://github.com/MatteoVincenti/pi-system-monitor"><picture><source media="(prefers-color-scheme: dark)" srcset="./art/pi-monitor-dark.svg"><img align="right" width="26%" src="./art/pi-monitor.svg" alt="A monitor tracks activity on a Raspberry Pi."></picture></a>

### [Pi System Monitor](https://github.com/MatteoVincenti/pi-system-monitor)

If a Raspberry Pi slows down, you can check CPU and memory usage alongside its logs in **Grafana**. The **Docker** setup also runs on other Linux machines.

<br clear="both">

## AI at work

### Leading the team

I’ve been building software since 2012 and still write code in PHP and Laravel. I set our annual R&D goals with the CEO and work with Product and Business to decide what to build next.

Our team decides which tasks to delegate to coding agents and how to review their work. I configure our repositories so the agents can find the project context, our coding conventions and the checks to run.

### Where to invest in AI

An assistant can draft a product description in seconds. I look at **how long it takes to publish an accurate page**, including the time spent checking specifications and correcting errors.

Before a pilot, I ask the people who manage the catalogue how much time we’d need to save to justify the cost.

### An assistant for the product catalogue

If you can read a product record but can’t edit it, your AI assistant must respect the same restriction.

I worked on the **Model Context Protocol (MCP)** server that connects Claude and ChatGPT to On Page®. The server checks whether the assistant has access to the editing tool and whether the user can change that record.

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="./art/catalogue-dark.svg"><img src="./art/catalogue.svg" width="420" alt="A sales assistant and a website chatbot reach the same product catalogue through an MCP server with different permissions." /></picture>
</p>

[How the On Page® integration works](https://onpage.it/blog/saas-compatibile-con-mcp-come-on-page-integra-lai-nel-pim/) (in Italian)

### AI training at work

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

[matteovincenti.com](https://www.matteovincenti.com/en) · [Back to projects](#selected-projects)
