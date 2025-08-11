# Create YUV App

> The fastest way to create production-ready Next.js applications with authentication, modern UI, and TypeScript.

[![npm version](https://img.shields.io/npm/v/create-yuv-app.svg)](https://www.npmjs.com/package/create-yuv-app)
[![Downloads](https://img.shields.io/npm/dm/create-yuv-app.svg)](https://www.npmjs.com/package/create-yuv-app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ⚡ Quick Start

```bash
npx create-yuv-app my-app
cd my-app
npm run dev
```

That's it! Your app will be running at `http://localhost:3000` 🚀

## 🎯 What You Get

- **⚡ Next.js 15** - Latest App Router with Turbopack
- **🔐 Clerk Authentication** - Complete auth solution with sign-in/sign-up
- **🎨 Shadcn/ui** - Beautiful, accessible UI components
- **📱 Responsive Design** - Mobile-first with Tailwind CSS
- **🎯 TypeScript** - Full type safety out of the box
- **🎭 Lucide Icons** - Beautiful icon library
- **🛡️ Middleware Protection** - Route-based authentication
- **✨ Modern Tooling** - ESLint, PostCSS, and more

## 📋 Requirements

- **Node.js 18+**
- **npm** / **yarn** / **pnpm**

## 🛠️ Usage

### Interactive Mode

```bash
npx create-yuv-app my-awesome-app
```

The CLI will guide you through:
- ✅ Project setup
- ✅ Dependency installation
- ✅ Environment file creation
- ✅ Git repository initialization

### What Happens Next?

1. **📦 Clones** the latest boilerplate
2. **🧹 Cleans** repository history for a fresh start
3. **📝 Creates** `.env.local` with Clerk template
4. **📥 Installs** all dependencies
5. **🔗 Initializes** new git repository
6. **✅ Ready** to start coding!

## 🔑 Setting Up Clerk Auth

1. Visit [Clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Copy your keys to `.env.local`:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

4. Start coding! 🎉

## 🏗️ Project Structure

```
my-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── dashboard/          # Protected dashboard
│   │   ├── sign-in/           # Auth pages
│   │   ├── sign-up/           
│   │   ├── globals.css        
│   │   ├── layout.tsx         
│   │   └── page.tsx           # Landing page
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn/ui components
│   │   └── *.tsx             # Custom components
│   ├── lib/
│   │   └── utils.ts          
│   └── middleware.ts         # Auth protection
├── public/                   # Static assets
├── .env.local               # Environment variables
└── package.json
```

## 🎨 Available Components

Pre-installed Shadcn/ui components:
- Avatar, Badge, Button, Card
- Dialog, Dropdown Menu, Input, Label
- Navigation Menu, Separator

Add more with: `npx shadcn@latest add [component-name]`

## 📖 Commands

After creating your app:

```bash
# Development
npm run dev          # Start dev server with Turbopack

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
```

## 🚀 Deployment

### Vercel (Recommended)
1. `git push` to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Add Clerk environment variables
4. Deploy! 🎉

### Other Platforms
```bash
npm run build
npm start
```

## 💡 Examples

```bash
# Create app with custom name
npx create-yuv-app "My Startup MVP"

# Create in current directory
npx create-yuv-app .
```

## 🤝 Contributing

Found a bug or want to contribute? 

1. Fork the repo
2. Create your feature branch
3. Submit a pull request

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 🙏 Credits

Created with ❤️ by **[Yuval Avidani](https://yuv.ai)**, Founder of YUV.AI

### Connect:
- 🐦 Twitter: [@yuvalav](https://x.com/yuvalav)
- 📸 Instagram: [@yuval_770](https://instagram.com/yuval_770)  
- 🔗 Links: [linktr.ee/yuvai](https://linktr.ee/yuvai)
- 🌐 Website: [yuv.ai](https://yuv.ai)

---

⭐ **Star the repo if this helped you build something awesome!**

## 🆘 Support

Need help?
- 📚 [Documentation](https://github.com/hoodini/nextjs-clerk-shadcn-boilerplate)
- 🐛 [Report Issues](https://github.com/hoodini/create-yuv-app/issues)
- 💬 [Discussions](https://github.com/hoodini/create-yuv-app/discussions)

*Happy coding! 🚀*