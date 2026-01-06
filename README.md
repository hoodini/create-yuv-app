# create-yuv-app

<div align="center">

![npm version](https://img.shields.io/npm/v/create-yuv-app?style=for-the-badge&logo=npm)
![npm downloads](https://img.shields.io/npm/dm/create-yuv-app?style=for-the-badge&logo=npm)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**🚀 Create a production-ready Next.js + Bun app in seconds**

Get started with the ultimate Next.js boilerplate featuring Bun, Shadcn/ui, Tailwind CSS, and Google Authentication - all set up with one command.

[View Template](https://github.com/hoodini/nextjs-bun-starter) • [Report Issue](https://github.com/hoodini/create-yuv-app/issues) • [npm Package](https://www.npmjs.com/package/create-yuv-app)

</div>

---

## ⚡ Quick Start

### Installation

Create a new project with one command:

#### With Bun (Recommended - 30x faster)
```bash
bun create yuv-app my-project
```

#### With npm
```bash
npm create yuv-app my-project
```

#### With pnpm
```bash
pnpm create yuv-app my-project
```

#### With Yarn
```bash
yarn create yuv-app my-project
```

### Next Steps

After installation completes:

```bash
cd my-project
```

**Configure environment variables:**
1. Copy `.env.example` to `.env.local`
2. Add your Google OAuth credentials (see [setup guide](https://github.com/hoodini/nextjs-bun-starter#-configure-authentication-required))

**Start development:**
```bash
bun run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

---

## 🎁 What You Get

This command sets up a complete, production-ready Next.js application with:

### 🚀 Core Stack
- **[Next.js 16](https://nextjs.org/)** - Latest with App Router & Server Components
- **[Bun](https://bun.sh/)** - 30x faster than npm, native TypeScript support
- **[React 19](https://react.dev/)** - Latest React with concurrent features
- **[TypeScript 5](https://www.typescriptlang.org/)** - Full type safety with strict mode

### 🎨 UI & Styling
- **[Shadcn/ui](https://ui.shadcn.com/)** - Beautiful, accessible components
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS with latest features
- **[Dark Mode](https://github.com/pacocoursey/next-themes)** - System-aware theme switching
- **[Lucide Icons](https://lucide.dev/)** - 1000+ beautiful icons
- **[Geist Font](https://vercel.com/font)** - Vercel's optimized font family

### 🔐 Authentication
- **[NextAuth.js](https://next-auth.js.org/)** - Complete authentication solution
- **Google OAuth** - Pre-configured (just add credentials)
- **Protected Routes** - Example implementations included
- **Session Management** - Server & client-side handling

### 🛠️ Developer Experience
- **[React Hook Form](https://react-hook-form.com/)** - Performant forms
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **Hot Reloading** - Instant feedback with Turbopack
- **ESLint Ready** - Code quality tools configured

### 📦 Pre-installed Components
- Avatar
- Button
- Card
- Dropdown Menu
- Form
- Input
- Label
- Mode Toggle
- Separator

---

## 📊 Performance

| Metric | npm | Bun | Winner |
|--------|-----|-----|--------|
| **Installation** | ~45s | ~1.5s | 🏆 **Bun (30x faster)** |
| **Disk Space** | ~500MB | ~200MB | 🏆 **Bun (60% smaller)** |
| **Script Execution** | ~150ms | ~25ms | 🏆 **Bun (6x faster)** |

---

## 🎯 Perfect For

✅ SaaS applications  
✅ Landing pages  
✅ Web applications  
✅ Portfolio sites  
✅ MVP development  
✅ Hackathon projects  

---

## 📚 Documentation

### Full Template Documentation
- [Complete Documentation](https://github.com/hoodini/nextjs-bun-starter)
- [Project Structure](https://github.com/hoodini/nextjs-bun-starter#-project-structure)
- [Configuration Guide](https://github.com/hoodini/nextjs-bun-starter#-configuration)
- [Adding Components](https://github.com/hoodini/nextjs-bun-starter#-adding-new-components)
- [Deployment Guide](https://github.com/hoodini/nextjs-bun-starter#-deployment)

### Quick Commands

After creating your project:

```bash
# Development
bun run dev          # Start dev server

# Building
bun run build        # Create production build
bun run start        # Start production server

# Linting
bun run lint         # Run ESLint

# Add Shadcn components
bunx shadcn add [component-name]
```

---

## 🔧 Requirements

- **Bun** (recommended) or **Node.js 18+**
- **Git**

### Install Bun

**Linux/macOS:**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Windows (PowerShell):**
```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

---

## 🐛 Troubleshooting

### Installation fails
```bash
# Clear cache and try again
bun pm cache rm
bun create yuv-app my-project
```

### Permission errors
```bash
# On Linux/macOS, ensure proper permissions
sudo chown -R $USER my-project
```

### Git not found
Make sure Git is installed: https://git-scm.com/downloads

---

## 🤝 Contributing

Found a bug or have a suggestion? 

- [Report an issue](https://github.com/hoodini/create-yuv-app/issues)
- [View the template](https://github.com/hoodini/nextjs-bun-starter)
- [Submit a PR](https://github.com/hoodini/create-yuv-app/pulls)

---

## 📄 License

MIT © [Yuval Avidani](https://yuv.ai)

---

## 👨‍💻 About the Creator

<div align="center">

**Yuval Avidani**  
AWS AI Superstar • GitHub Star • Founder of YUV.AI Community

AI Builder & Speaker with 2 decades of experience in tech

[![Website](https://img.shields.io/badge/Website-yuv.ai-blue?style=flat-square)](https://yuv.ai)
[![GitHub](https://img.shields.io/badge/GitHub-hoodini-black?style=flat-square&logo=github)](https://github.com/hoodini)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Yuval_Avidani-0077b5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/%F0%9F%8E%97%EF%B8%8Fyuval-avidani-87081474/)
[![Twitter](https://img.shields.io/badge/Twitter-@yuvalav-1da1f2?style=flat-square&logo=twitter)](https://x.com/yuvalav)

</div>

---

## 💖 Support

If this tool helped you ship faster:

- ⭐ [Star the repo](https://github.com/hoodini/create-yuv-app)
- 🐛 [Report issues](https://github.com/hoodini/create-yuv-app/issues)
- 📢 Share with other developers
- ☕ [Buy me a coffee](https://buymeacoffee.com/yuvalav)

---

<div align="center">

**Built with ❤️ by [Yuval Avidani](https://yuv.ai)**

🤖 *Powered by AI • Optimized for Developers*

</div>
