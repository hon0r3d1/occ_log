# OCC Log | Collaborative Operations Tracking

> **A browser-based operations-log prototype focused on accountability, coordinated editing, and traceable operational work.**

[![Version](https://img.shields.io/badge/legacy-v1.2.0-64748b?style=flat-square)](UPDATE_1_2_0.txt) [![Status](https://img.shields.io/badge/status-historical%20prototype-amber?style=flat-square)](#project-status) [![Stack](https://img.shields.io/badge/stack-JavaScript%20%7C%20PHP%20%7C%20MySQL-0f766e?style=flat-square)](#architecture)

## The problem

Teams that rely on shared spreadsheets or fragmented documentation can struggle to coordinate edits, retain a reliable record of who changed what, and provide safe read-only access. The original OCC Log was developed to explore a centralized web workflow in response to reported freezing, duplicate or lost entries, and observer-access limitations in older tools.

**The product opportunity:** a purpose-built operational issue register for small engineering, manufacturing, maintenance, or field-service teams that need accountability without immediately adopting a large enterprise platform.

## What the prototype delivered

| Capability | Purpose |
| --- | --- |
| Browser-based operations register | A shared view of issues, actions, and work status |
| Item detail and editable data grid | Review and update records using a familiar workflow |
| Read/write account concepts | Distinguish observers and contributors |
| Cell lock/unlock workflow | Explore coordination when several contributors need the same fields |
| Field-level change history | Retain previous/new values, actor information, and timestamps |
| Evidence attachment integration | Associate supporting images with log entries |
| Filtering and paginated change-log interface | Make historical activity easier to review |

The original project demonstrates full-stack integration, relational data modeling, user workflow design, collaboration concepts, and incremental delivery. These are prototype capabilities, not a claim that the system achieved production-grade security or conflict-free operation.

## Product and business potential

OCC Log explores the category of lightweight operations management software: a workflow between shared spreadsheets and larger issue-management systems.

### Target buyer hypotheses

- Small manufacturing or engineering teams tracking operational issues and handoffs.
- Maintenance and repair shops coordinating work and evidence across shifts.
- Field-service or inspection teams that need searchable change history and status.
- Internal teams looking for a narrowly scoped alternative to an oversized platform.

### Proposed revenue model (not launched or validated)

| Offering | Potential value |
| --- | --- |
| Team subscription | Hosted shared register, search, audit history, and access roles |
| Business tier | Deployment options, additional permissions, integrations, and reporting |
| Implementation services | Setup, authorized data migration, and workflow customization |

A commercially useful pilot would measure time spent finding records, rework from conflicting updates, audit completeness, and handoff delays. For example, **monthly time savings × loaded labor cost** provides a starting point for testing willingness to pay. No revenue, paying customers, production usage, or quantified historical savings are claimed here. A paid pilot would be the next validation step for a separately hardened product.

## Architecture

```mermaid
flowchart LR
    U[Browser users] --> F[JavaScript / HTML interface]
    F --> P[PHP request handlers]
    P --> DB[(MySQL records and change history)]
    P --> S[(MinIO / S3-compatible storage)]
```

| Area | Technology / responsibility |
| --- | --- |
| Frontend | HTML, CSS, JavaScript, editable table and detail views |
| Backend | PHP request handlers for reads, updates, login, locks, and logs |
| Database | MySQL for relational persistence |
| Attachments | MinIO / S3-compatible object storage |
| Change history | Field-level records of edits and a review interface |

## Repository guide

| File or group | Purpose |
| --- | --- |
| [`ECC_LOG.html`](ECC_LOG.html), [`script_init.js`](script_init.js) | Main log interface and grid logic |
| [`item.html`](item.html), [`item_init.js`](item_init.js) | Item-focused workflow |
| [`update_mysql.php`](update_mysql.php) | Record update handling |
| [`lock.php`](lock.php) | Original cell reservation implementation |
| [`login.php`](login.php) | Original login prototype |
| [`changes_log.html`](changes_log.html), [`log.php`](log.php) | Change history review |
| [`upload.php`](upload.php), [`serve-image.php`](serve-image.php) | Original attachment integration |
| [`Updates/`](Updates/) | Development and release notes |

## Project status

**Historical prototype, developed in 2024.** The repository is preserved as an engineering case study rather than a turnkey, actively maintained production application.

The release notes document the evolution of the project, including fixes to lock/unlock behavior and limitations that remained in refresh and detail-view functionality.

- [Version 1.1.0](Updates/UPDATE_1_1_0.txt)
- [Version 1.1.1](Updates/UPDATE_1_1_1.txt)
- [Version 1.2.0](UPDATE_1_2_0.txt)

### Important setup and usage note

This snapshot requires a compatible PHP/MySQL environment and object-storage configuration. It is not intended for public deployment as-is. A clean environment, synthetic data, verified ownership/authorization, and independent security review are prerequisites before reusing or sharing any historical data or configuration. Do not use existing configuration or database exports to set up a demonstration. The independent successor, **OCC Log Remastered**, has a separate repository and version history, its own documented setup, fictional dataset, and automated verification suite. This historical repository is retained unchanged except for documentation.

## Engineering lessons

- Collaborative interfaces need explicit concurrency and conflict management, not just visible UI locks.
- Data integrity and auditability depend on consistent server-side contracts.
- A product requires reproducible setup, automated verification, and clear boundaries between prototype behavior and production guarantees.
- The narrowest useful workflow should be validated with real prospective users before investing in a larger platform.

## Author

[Joseph Zyla / @hon0r3d1](https://github.com/hon0r3d1). Original 2024 project materials and history are retained. No commercial release or licensing of third-party or former-employer material should be inferred from this repository.
