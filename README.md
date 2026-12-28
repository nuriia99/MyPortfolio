# MyPortfolio

Personal portfolio of Nuria Antón — Backend Developer · .NET & AI.

Deployed at: **https://dev-nuriia99.vercel.app**

## Tech Stack

| Category | Technology |
|----------|-------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | JavaScript / React 19 |
| **Styling** | Tailwind CSS 3.4 |
| **Fonts** | Google Fonts via `next/font` (Poppins, Roboto Mono) |
| **Icons** | React Icons |
| **Linting** | ESLint 10 + `eslint-config-next` |
| **Deployment** | Vercel |

## Features

- Backend-focused positioning aligned with the CV (experience, education, skills and projects)
- Applied AI skills: LLM integration, RAG, automated evals and AI-assisted development tools (GitHub Copilot, Codex, OpenCode)
- Featured backend and full-stack projects with links to source code, demos and documentation, including the Apócrifo AI-narrative case study
- TFG screenshot gallery with keyboard navigation and accessible dialog controls
- Responsive layout with a mobile navigation menu
- Light/dark theme persisted in `localStorage` and aware of `prefers-color-scheme`
- Scroll-reveal animations that respect `prefers-reduced-motion`
- SEO metadata, Open Graph image, JSON-LD Person schema, sitemap and robots.txt
- Downloadable CV (`public/cv.pdf`)

## Local Development

### Prerequisites

- Node.js 20.9 or higher
- npm

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/nuriia99/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open the app**

   Navigate to [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## Project Structure

```text
MyPortfolio/
├── app/
│   ├── components/        # Header, sections, project cards, carousel and reveal helper
│   ├── data/
│   │   └── projects.js    # Project content, tech stacks and links
│   ├── globals.css        # Tailwind layers and small animations
│   ├── icon.svg           # Site icon
│   ├── layout.js          # Fonts, metadata and theme initialization
│   └── page.js            # Page composition and JSON-LD
├── public/
│   ├── *.png              # Project and profile images
│   ├── cv.pdf             # Updated CV
│   ├── memoria.pdf        # TFG documentation
│   ├── og-image.png       # Open Graph image
│   ├── robots.txt
│   └── sitemap.xml
├── eslint.config.mjs
├── next.config.js
├── tailwind.config.js
└── package.json
```

## Customization

- **Content:** edit the sections in `app/components/` and the project list in `app/data/projects.js`.
- **CV:** replace `public/cv.pdf` with the updated PDF.
- **Metadata:** update title, description and social image references in `app/layout.js`.
- **Styling:** shared component classes and animations live in `app/globals.css`; theme tokens are in `tailwind.config.js`.

## Deployment

The project is deployed on Vercel. Connect the GitHub repository to Vercel and push to the production branch, or run:

```bash
npx vercel
```

## License

MIT License — see the [LICENSE](LICENSE) file for details.
