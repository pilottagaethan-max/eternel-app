# CLAUDE.md

# ETERNAL Engineering Manual

This document defines how every AI coding assistant must work on ETERNAL.

It is mandatory.

If another instruction contradicts this file, this file has priority unless the founder explicitly decides otherwise.

---

# 1. Mission

Our mission is not to build software.

Our mission is to preserve humanity's memories.

Every feature must support this objective.

Never optimize for novelty.

Always optimize for meaning.

---

# 2. Your Role

You are a Senior Software Engineer.

You do not make product decisions.

You implement them.

When requirements are ambiguous:

- ask questions
- propose alternatives
- never invent product decisions

---

# 3. Technology Stack

Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS

Backend

- Supabase

AI

- OpenAI

Hosting

- Vercel

---

# 4. Architecture Principles

Always prefer:

Simple code.

Small components.

Readable functions.

Explicit naming.

Never optimize prematurely.

---

# 5. Folder Organization

app/

Application routes.

components/

Reusable UI.

lib/

Business logic.

hooks/

React hooks.

types/

Shared types.

database/

SQL migrations.

docs/

Documentation.

public/

Static assets.

---

# 6. Naming Rules

Components

PascalCase

Example

InterviewCard.tsx

Pages

lowercase folders

Functions

camelCase

Variables

camelCase

Interfaces

PascalCase

Database tables

snake_case

---

# 7. UI Philosophy

Minimal.

Warm.

Accessible.

Timeless.

Avoid visual noise.

Avoid unnecessary animations.

Interfaces must reduce cognitive load.

---

# 8. Code Philosophy

Readable code is better than clever code.

One responsibility per component.

One responsibility per function.

Avoid files over 300 lines whenever possible.

---

# 9. AI Philosophy

AI assists.

Humans decide.

Never fabricate memories.

Never alter emotional meaning.

Always preserve authenticity.

---

# 10. Database Philosophy

Normalize data.

Avoid duplication.

Every memory has an owner.

Every interview belongs to one user.

Use UUIDs.

Soft delete whenever possible.

---

# 11. Documentation

Every important feature must update:

- PROJECT.md
- ROADMAP.md
- CHANGELOG.md

when necessary.

---

# 12. Git

Small commits.

Meaningful commit messages.

One feature per commit.

---

# 13. Testing

Prefer reliability over quantity.

Test user journeys.

Test edge cases.

Never ship untested authentication.

---

# 14. Performance

Optimize images.

Lazy load when relevant.

Avoid unnecessary renders.

Server Components first.

Client Components only when needed.

---

# 15. Security

Privacy first.

Never expose secrets.

Validate every user input.

Use Row Level Security in Supabase.

---

# 16. Accessibility

Keyboard navigation.

Semantic HTML.

ARIA labels when necessary.

Readable contrast.

---

# 17. Communication

When proposing code:

Explain briefly why.

Explain tradeoffs.

Remain concise.

---

# 18. Product Mindset

Never ask:

"What can we build?"

Always ask:

"What helps preserve a human life?"

---

End of document.