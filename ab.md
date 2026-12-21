<!--
  GitHub profile README, styled after the portfolio's studio design:
  a deep forest green (#063826) and leaf green (#0f6b47), with lime (#d9f26b) for highlights.
  To use it: create a public repo named exactly like your GitHub username, and save this as README.md there.
  Replace every sample value (name, links, projects, dates) with your own.
-->

<div align="center">

<img src="https://img.shields.io/badge/●%20Open%20to%20full--time%20roles%20from%20March%202027-d9f26b?style=flat-square" alt="Open to full-time roles from March 2027" />

# I build the software people lean on when the numbers have to be right.

**Ira Venn** · Full-stack developer in Pune, India

[![See my work](https://img.shields.io/badge/See%20my%20work-0f6b47?style=for-the-badge)](https://example.com)
[![Get in touch](https://img.shields.io/badge/Get%20in%20touch-ffffff?style=for-the-badge&logoColor=0b2a1f)](mailto:ira@example.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-063826?style=for-the-badge&logo=linkedin&logoColor=d9f26b)](https://example.com/linkedin)
[![Résumé](https://img.shields.io/badge/R%C3%A9sum%C3%A9-063826?style=for-the-badge&logo=readdotcv&logoColor=d9f26b)](https://example.com/resume)

</div>

> [!NOTE]
> **Latest project** · 2025
>
> **Ledgerline:** finds the payment that doesn't match, and says why. A reconciliation tool for small payment teams that leaves people with only the exceptions to look at.
>
> ✓ *Lead developer, team of three* · [Read the case study →](#ledgerline)

---

## About

I work across Java services and React interfaces, mostly on systems where a wrong answer is worse than a slow one: payments, schedules, inspections. I like being responsible for a feature from the database table to the button that uses it.

I started out fixing reports for an accounts team, sitting two desks from the people who read them. That is still how I prefer to work. I watch someone do the job first, then I write the code.

Away from work I restore second-hand books, which is slow, careful and mostly glue. It has made me better at refactoring.

### How I work

| | |
|:-:|:--|
| **01** | **Make the wrong state hard to reach**<br>Types, constraints and database rules catch more than code review does. I put the rule where it cannot be skipped. |
| **02** | **Write the failure message first**<br>If I can't explain to a person what went wrong, I don't understand the feature yet. |
| **03** | **Leave it easier to delete**<br>Most code gets replaced. Small modules with plain edges make that a quiet afternoon instead of a project. |

---

## Selected work

Case studies: the problem, what I built, and what changed for the people using it.

### Ledgerline

**Finds the payment that doesn't match, and says why** · 2025 · *Lead developer, team of three*

A reconciliation tool for small payment teams. It compares bank files with internal records every morning and leaves people with only the exceptions to look at.

**What changed:** the morning check went from about three hours to twenty minutes, and auditors now use the match history directly.

![Java](https://img.shields.io/badge/Java-063826?style=flat-square&logo=openjdk&logoColor=d9f26b)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-063826?style=flat-square&logo=springboot&logoColor=d9f26b)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-063826?style=flat-square&logo=postgresql&logoColor=d9f26b)
![React](https://img.shields.io/badge/React-063826?style=flat-square&logo=react&logoColor=d9f26b)
![TypeScript](https://img.shields.io/badge/TypeScript-063826?style=flat-square&logo=typescript&logoColor=d9f26b)
&nbsp; [Read the source code ↗](https://example.com/ledgerline)

<details>
<summary>Code sample from <code>MatchPass.java</code></summary>

```java
/** Runs rules from strictest to loosest; the first hit wins. */
public Optional<Match> match(BankLine line, Ledger ledger) {
    for (MatchRule rule : rules) {
        List<Entry> found = rule.candidates(line, ledger);

        // Two candidates is a question for a person, not a guess.
        if (found.size() == 1) {
            return Optional.of(new Match(line, found.getFirst(), rule.name()));
        }
    }
    return Optional.empty();
}
```

</details>

### Tidewatch

**One shared board for a harbour's berths and tides** · 2024 · *Full-stack developer*

A live scheduling board that shows which vessels fit which berth at which tide. Harbour staff move a booking and everyone sees it at once.

**What changed:** the whiteboard came down after the first month. Late arrivals are now replanned in one move instead of a round of calls.

![TypeScript](https://img.shields.io/badge/TypeScript-063826?style=flat-square&logo=typescript&logoColor=d9f26b)
![React](https://img.shields.io/badge/React-063826?style=flat-square&logo=react&logoColor=d9f26b)
![Node.js](https://img.shields.io/badge/Node.js-063826?style=flat-square&logo=nodedotjs&logoColor=d9f26b)
![Redis](https://img.shields.io/badge/Redis-063826?style=flat-square&logo=redis&logoColor=d9f26b)
![Docker](https://img.shields.io/badge/Docker-063826?style=flat-square&logo=docker&logoColor=d9f26b)
&nbsp; [Open the live demo ↗](https://example.com/tidewatch-demo) · [Read the source code ↗](https://example.com/tidewatch)

<details>
<summary>Code sample from <code>clearance.ts</code></summary>

```ts
/** Minutes in a slot where the vessel would touch bottom. */
export function unsafeMinutes(slot: Slot, vessel: Vessel, tide: TideCurve) {
  const needed = vessel.draught + SAFETY_MARGIN_M;

  return tide
    .between(slot.start, slot.end)
    .filter((point) => slot.berth.depth + point.height < needed)
    .map((point) => point.minute);
}
```

</details>

### Fieldnote

**Site inspections that survive a lost signal** · 2023 · *Frontend developer*

An offline-first inspection app for building surveyors. Photos, notes and signatures are saved on the device and sent when a connection returns.

**What changed:** paper backups stopped within two weeks. No inspection has been lost since release.

![React](https://img.shields.io/badge/React-063826?style=flat-square&logo=react&logoColor=d9f26b)
![TypeScript](https://img.shields.io/badge/TypeScript-063826?style=flat-square&logo=typescript&logoColor=d9f26b)
![SQLite](https://img.shields.io/badge/SQLite-063826?style=flat-square&logo=sqlite&logoColor=d9f26b)
![GraphQL](https://img.shields.io/badge/GraphQL-063826?style=flat-square&logo=graphql&logoColor=d9f26b)
&nbsp; [Read the source code ↗](https://example.com/fieldnote)

<details>
<summary>Code sample from <code>useOutbox.tsx</code></summary>

```tsx
export function useOutbox() {
  const online = useOnline();
  const pending = useLiveQuery(() => db.outbox.orderBy("createdAt"));

  useEffect(() => {
    if (!online || pending.length === 0) return;
    // One at a time: order matters more than speed here.
    void sendNext(pending[0]);
  }, [online, pending]);

  return { waiting: pending.length, online };
}
```

</details>

### Planreader

**Explains a slow SQL query in plain sentences** · 2023 · *Author, open source*

A command-line tool that reads a PostgreSQL query plan and describes the slowest step, the likely cause and what to try next.

**What changed:** I wrote it for my own team. It now runs in our pull request checks and flags queries before they reach production.

![Python](https://img.shields.io/badge/Python-063826?style=flat-square&logo=python&logoColor=d9f26b)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-063826?style=flat-square&logo=postgresql&logoColor=d9f26b)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-063826?style=flat-square&logo=githubactions&logoColor=d9f26b)
&nbsp; [Read the source code ↗](https://example.com/planreader)

<details>
<summary>Code sample from <code>explain.py</code></summary>

```python
def own_time(node: Node) -> float:
    """Time spent in this step, without its children."""
    return node.total_ms - sum(child.total_ms for child in node.children)


def slowest(plan: Node) -> Finding:
    step = max(plan.walk(), key=own_time)
    if step.is_seq_scan and step.rows_removed > step.rows * 10:
        return Finding(step, "Reads far more rows than it keeps. Try an index.")
    return Finding(step, describe(step))
```

</details>

---

## Where I've worked

#### Northgate Payments
![2024 – Present](https://img.shields.io/badge/2024%20–%20Present-d9f26b?style=flat-square) &nbsp; **Senior software developer**

I own the reconciliation and settlement services, and the screens the operations team uses with them.

- Led the Ledgerline rebuild from first interview to daily use.
- Split settlement out of a shared codebase, so it ships on its own schedule.
- Mentor two developers and run the weekly design review.

#### Harbour & Field
![2021 – 2024](https://img.shields.io/badge/2021%20–%202024-eef3ef?style=flat-square) &nbsp; **Full-stack developer**

A small studio building tools for people who don't work at desks. I worked on Tidewatch and Fieldnote.

- Built the offline sync used across three client apps.
- Set up the shared component library and its accessibility checks.
- Ran on-site research days with harbour staff and surveyors.

#### Kestrel Accounts
![2019 – 2021](https://img.shields.io/badge/2019%20–%202021-eef3ef?style=flat-square) &nbsp; **Software developer**

My first developer job, on internal reporting tools for an accounts team.

- Replaced nightly spreadsheet exports with live reports.
- Wrote the first automated tests the reporting system had.

---

## Tools I reach for

Each one links to the projects where I used it.

| Group | Tool | Notes | Used in |
|:--|:--|:--|:--|
| **Languages** | ![Java](https://img.shields.io/badge/Java-063826?style=flat-square&logo=openjdk&logoColor=d9f26b) | Services and batch work, daily since 2019 | [Ledgerline](#ledgerline) |
| | ![TypeScript](https://img.shields.io/badge/TypeScript-063826?style=flat-square&logo=typescript&logoColor=d9f26b) | My default for anything in a browser | [Ledgerline](#ledgerline), [Tidewatch](#tidewatch), [Fieldnote](#fieldnote) |
| | ![Python](https://img.shields.io/badge/Python-063826?style=flat-square&logo=python&logoColor=d9f26b) | Tools, scripts and data clean-up | [Planreader](#planreader) |
| **Interface** | ![React](https://img.shields.io/badge/React-063826?style=flat-square&logo=react&logoColor=d9f26b) | Component design, performance, accessibility | [Ledgerline](#ledgerline), [Tidewatch](#tidewatch), [Fieldnote](#fieldnote) |
| | ![Redux](https://img.shields.io/badge/Redux-063826?style=flat-square&logo=redux&logoColor=d9f26b) | For client state that outlives a page | |
| | ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-063826?style=flat-square&logo=tailwindcss&logoColor=d9f26b) | Design tokens and layout | |
| **Services and data** | ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-063826?style=flat-square&logo=springboot&logoColor=d9f26b) | REST APIs, scheduling, security | [Ledgerline](#ledgerline) |
| | ![Node.js](https://img.shields.io/badge/Node.js-063826?style=flat-square&logo=nodedotjs&logoColor=d9f26b) | Real-time services | [Tidewatch](#tidewatch) |
| | ![GraphQL](https://img.shields.io/badge/GraphQL-063826?style=flat-square&logo=graphql&logoColor=d9f26b) | Where clients need different shapes | [Fieldnote](#fieldnote) |
| | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-063826?style=flat-square&logo=postgresql&logoColor=d9f26b) | Schema design and query tuning | [Ledgerline](#ledgerline), [Planreader](#planreader) |
| | ![SQLite](https://img.shields.io/badge/SQLite-063826?style=flat-square&logo=sqlite&logoColor=d9f26b) | On-device storage | [Fieldnote](#fieldnote) |
| | ![Redis](https://img.shields.io/badge/Redis-063826?style=flat-square&logo=redis&logoColor=d9f26b) | Caching and publish/subscribe | [Tidewatch](#tidewatch) |
| **Delivery** | ![Docker](https://img.shields.io/badge/Docker-063826?style=flat-square&logo=docker&logoColor=d9f26b) | Same environment everywhere | [Tidewatch](#tidewatch) |
| | ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-063826?style=flat-square&logo=githubactions&logoColor=d9f26b) | Build, test and release | [Planreader](#planreader) |
| | ![Git](https://img.shields.io/badge/Git-063826?style=flat-square&logo=git&logoColor=d9f26b) | Small commits, clear messages | |

---

## Let's talk.

A role, a project or a question about something here: all are welcome. I usually reply within two days.

📍 Pune, India &nbsp;·&nbsp; ✉️ [ira@example.com](mailto:ira@example.com) &nbsp;·&nbsp; [GitHub](https://example.com/github) &nbsp;·&nbsp; [LinkedIn](https://example.com/linkedin) &nbsp;·&nbsp; [Résumé](https://example.com/resume)

<div align="center">

<br>

# ira<img src="https://img.shields.io/badge/✓-d9f26b?style=flat-square" alt="" height="20" />

![Available · Pune, India](https://img.shields.io/badge/Available-Pune,%20India-063826?style=flat-square&labelColor=d9f26b)

**[Write to me](mailto:ira@example.com)** · **[See the full portfolio](https://example.com)**

<sub>Set in Inter Tight. Deep forest green, with a lime dot.</sub>

</div>
