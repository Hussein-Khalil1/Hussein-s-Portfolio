# Hussein Khalil — Portfolio

A personal portfolio built around an "interview me" idea: visitors can ask an AI version of me about my projects, coursework and skills, or read the static portfolio.

Buit with NextJS, React, TypeScript and Tailwind CSS.

## Pages

| Route        | What it is                                                                 |
| ------------ | -------------------------------------------------------------------------- |
| `/`          | Landing page: hero, projects, about, skills and résumé                     |
| `/interview` | Interview screen with suggested questions, captions and a mic/typing input |

## Status

The interview screen is a front-end mockup:

- Suggested questions show canned answers as captions.
- The mic button only toggles a "listening" state, and the typed-question box does nothing yet.
- The avatar and project screenshots are placeholders.
- The résumé PDF and GitHub links are placeholders (`#`), and some copy is still in `[square brackets]`.

Planned: a RAG model over my projects and coursework, answers spoken in my voice, and a lip-synced avatar, self-hosted on a VM with Docker.


## Project Structure

```
app/
  layout.tsx        # fonts (Inter, Space Grotesk) and metadata
  page.tsx          # landing page
  interview/        # interview route
  globals.css       # global styles and animations
components/         # shared icons and avatar placeholder
```
