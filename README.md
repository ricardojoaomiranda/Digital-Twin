# Ricardo Miranda — Personal Website & Digital Twin

Personal website of **Ricardo Miranda**, a Lisbon-based professional transitioning into **Forward Deployed Engineering**, with a focus on **Agentic AI** and **LLM Engineering**.

The site presents my profile, career journey and technical skills. It also includes an AI "digital twin" that answers questions about my career, and a printable CV in English and Portuguese.

## About me

I spent over six years at **Fujitsu Portugal** (2019–2026) as a Marketing Consultant, working on brand strategy, digital projects and go-to-market initiatives inside a global technology organisation. That work taught me how enterprises operate, what stakeholders need, and how to translate complex technology into business value.

I'm now applying that business perspective to AI engineering: Python, LLMs, RAG, vector databases, LangChain, LangGraph, MCP and agentic application development. I'm most interested in the space between business and engineering — understanding operational challenges, finding where AI can create value, and turning those opportunities into working solutions.

**Career focus:** Forward Deployed Engineer · AI Solutions Engineer · Agentic AI Engineer · Applied AI Engineer · LLM Engineering

- Email: [ricardojoaomiranda@gmail.com](mailto:ricardojoaomiranda@gmail.com)
- LinkedIn: [linkedin.com/in/ricardojmiranda](https://www.linkedin.com/in/ricardojmiranda)

## Features

- **Personal website** (`/`) — profile, career journey, technical skills, AI development, education, languages and portfolio, in a dark "enterprise meets edgy" design.
- **Digital twin chat** — an LLM assistant grounded in my profile that answers questions about my experience and skills. It runs through [OpenRouter](https://openrouter.ai), and the API key stays on the server.
- **Printable CV** (`/cv` in English, `/cv/pt` in Portuguese) — a clean, white A4 layout that prints to a 2-page PDF from the browser, with an EN | PT switch.

Every page reads from a single profile file, so the website, the digital twin and the CV always show the same information.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- OpenRouter API (model: `nvidia/nemotron-3.5-lightning:free`)

## Project structure

```
app/
├── page.tsx                      # Homepage
├── layout.tsx                    # Root layout and page metadata
├── globals.css                   # Global styles, glass effects and print rules
├── content/
│   ├── profile.ts                # Profile content (English) — single source of truth
│   └── profile-pt.ts             # Profile content (Portuguese), used by the PT CV
├── components/
│   └── digital-twin-chat.tsx     # Chat interface
├── api/
│   └── digital-twin/route.ts     # Server route that calls OpenRouter
└── cv/
    ├── page.tsx                  # English CV (/cv)
    ├── pt/page.tsx               # Portuguese CV (/cv/pt)
    ├── cv-document.tsx           # Shared CV layout and section labels
    └── print-button.tsx          # "Download PDF" button
```

## Running locally

Requirements: Node.js 20 or newer, and an [OpenRouter API key](https://openrouter.ai/keys) for the digital twin.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a file named `.env.local` in the project folder with your key:

   ```
   OPENROUTER_API_KEY=your-key-here
   ```

   Never commit this file. `.gitignore` already excludes all `.env*` files.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Other commands:

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Creates a production build |
| `npm run start` | Serves the production build |

## Updating the content

- **Profile text:** edit `app/content/profile.ts`. The homepage, the digital twin and the English CV update automatically.
- **Portuguese CV:** edit `app/content/profile-pt.ts`. It has the same structure as the English file, and TypeScript reports an error if a section is missing.
- **Which jobs appear on the CV:** each entry in `experience` has an `includeInCv` flag. Set it to `true` to show that job on the CV. The website always shows the full history.
- **Digital twin model:** change `OPENROUTER_MODEL` in `app/api/digital-twin/route.ts`.

## Generating the CV as a PDF

1. Open [http://localhost:3000/cv](http://localhost:3000/cv), or `/cv/pt` for Portuguese.
2. Click **Download PDF** (**Descarregar PDF** in Portuguese).
3. In the print dialog, choose **Save as PDF**.

## Roadmap

- Add finished projects to the portfolio section
- Rate limiting and stronger input validation on the chat endpoint
- Streaming responses in the digital twin chat
- Automated tests
- Public deployment
