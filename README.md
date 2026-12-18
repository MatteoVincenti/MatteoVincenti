<a href="https://www.matteovincenti.com/en">
  <img src="./art/header.png" width="830" alt="Matteo Vincenti, Engineering Team Lead at On Page®, Turin, Italy. matteovincenti.com" />
</a>

# Hi, I'm Matteo.

**Engineering Team Lead at [On Page®](https://onpage.it) · Full-stack engineer · Turin, Italy**

I build software, help teams make better technical decisions, and turn research into working products. My work spans architecture, hands-on development, and the people who keep a system moving forward.

These days, I also design **software agents, MCP servers, and AI integrations** that connect models to real application data and workflows.

**[Explore my website ↗](https://www.matteovincenti.com/en)** &nbsp; / &nbsp; **[Let's talk on LinkedIn ↗](https://www.linkedin.com/in/matteo-vincenti/)**

---

## Agents that remember

<p>
  <a href="https://github.com/MatteoVincenti/agent-journal">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./art/logos/agent-journal.svg">
      <img src="./art/logos/agent-journal-light.svg" height="56" alt="Agent Journal" />
    </picture>
  </a>
</p>

A coding agent starts every session without what the last one learned. **[agent-journal](https://github.com/MatteoVincenti/agent-journal)** gives Claude Code and Codex a shared memory in plain Markdown: they search it before they work and record what the work taught them.

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./art/agent-journal.png">
    <img src="./art/agent-journal.gif" width="830" alt="A session adds a brief, the keeper files it as a note, the curator drafts a rule, you approve it, and the next session finds it." />
  </picture>
</p>

- **One skill, `journal`.** Both agents read the same instructions: when to search, what to record, what to leave out.
- **Two agents.** The keeper turns short briefs into notes with evidence and links. The curator drafts rules from the notes, and a rule stays a draft until you approve it.
- **One Python script.** Standard library only: no server, no database file, no embeddings.

```bash
npx skills add MatteoVincenti/agent-journal@v1.0.0 -g -a claude-code -a codex
```

The [README](https://github.com/MatteoVincenti/agent-journal#set-it-up-with-your-agent) has the prompt that sets it up.

## Agents that work with real software

I work on the connections between **context, tools, and action**: retrieving relevant sources with RAG, exposing application capabilities through MCP, and orchestrating workflows with explicit permissions and review steps.

At On Page®, I've worked on making the PIM accessible to AI assistants through MCP. **[Read about the integration](https://onpage.it/blog/saas-compatibile-con-mcp-come-on-page-integra-lai-nel-pim/)** (article in Italian).

## Things you can open and read

<p>
  <a href="https://github.com/MatteoVincenti/log-service-js">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./art/logos/log-service-js.svg">
      <img src="./art/logos/log-service-js-light.svg" height="56" alt="LogService" />
    </picture>
  </a>
</p>

A TypeScript logging library with pluggable strategies and providers. A strategy chooses when a message leaves, a provider chooses where it goes, and you can replace either one.

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./art/log-service.png">
    <img src="./art/log-service.gif" width="830" alt="service.error() goes to a strategy that decides when the message leaves (now, after a timeout, on page hide) and to a provider that decides where it goes (console, page element, POST /logs)." />
  </picture>
</p>

<p>
  <a href="https://github.com/MatteoVincenti/pi-system-monitor">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./art/logos/pi-system-monitor.svg">
      <img src="./art/logos/pi-system-monitor-light.svg" height="56" alt="Pi System Monitor" />
    </picture>
  </a>
</p>

A Docker-based monitoring setup for Raspberry Pi and Linux that brings metrics, logs and dashboards together in Grafana.

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./art/pi-system-monitor.png">
    <img src="./art/pi-system-monitor.gif" width="830" alt="Telegraf reads the Raspberry Pi, writes to InfluxDB and is scraped by Prometheus. Container logs and the log files read by Alloy go to Loki. Grafana reads all three." />
  </picture>
</p>

<p>
  <a href="https://github.com/MatteoVincenti/code-from-exercism">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./art/logos/code-from-exercism.svg">
      <img src="./art/logos/code-from-exercism-light.svg" height="56" alt="Code from Exercism" />
    </picture>
  </a>
</p>

Thirty small exercises in Elixir, JavaScript and Rust, each with its tests.

## Where I put my energy

- **Engineering leadership.** Share the reasoning, make the constraints clear, and give people room to own decisions. The best idea doesn't have to be mine.
- **Software architecture.** Build modular systems that people can understand, maintain, and change. Weigh performance against complexity and the work a decision creates later.
- **Research & development.** Start with a useful question, run a focused experiment, and let the result decide what comes next.

## Tools I work with

| Layer | Tools |
| :--- | :--- |
| Interfaces | TypeScript · React · Next.js |
| Services | Node.js · PHP · Laravel · Symfony |
| Infrastructure | Docker · AWS · Linux |
| Agents & integrations | MCP · RAG · Workflow orchestration |

---

**Context first. Then the choice.**

More about my work, my approach, and what I'm exploring → **[matteovincenti.com](https://www.matteovincenti.com/en)**
