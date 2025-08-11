#!/usr/bin/env node

const { program } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const REPO_URL = 'https://github.com/hoodini/nextjs-clerk-shadcn-boilerplate.git';

async function createApp(projectName) {
  console.log(chalk.cyan('🚀 Welcome to Create YUV App!'));
  console.log(chalk.gray('   Created by Yuval Avidani - YUV.AI\n'));

  // Validate project name
  if (!projectName) {
    console.log(chalk.red('❌ Please provide a project name'));
    console.log(chalk.gray('   Example: npx create-yuv-app my-app'));
    process.exit(1);
  }

  // Check if directory already exists
  if (fs.existsSync(projectName)) {
    console.log(chalk.red(`❌ Directory "${projectName}" already exists`));
    process.exit(1);
  }

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'appName',
      message: 'What is your app name?',
      default: projectName,
      validate: (input) => input.length > 0 || 'App name is required'
    },
    {
      type: 'confirm',
      name: 'installDeps',
      message: 'Install dependencies automatically?',
      default: true
    },
    {
      type: 'confirm',
      name: 'createEnv',
      message: 'Create .env.local file with Clerk template?',
      default: true
    }
  ]);

  console.log('');
  
  // Clone repository
  const cloneSpinner = ora('📦 Cloning boilerplate repository...').start();
  try {
    execSync(`git clone ${REPO_URL} ${projectName}`, { stdio: 'ignore' });
    cloneSpinner.succeed('📦 Repository cloned successfully');
  } catch (error) {
    cloneSpinner.fail('❌ Failed to clone repository');
    console.log(chalk.red('Error:', error.message));
    process.exit(1);
  }

  // Navigate to project directory
  const projectPath = path.join(process.cwd(), projectName);
  process.chdir(projectPath);

  // Remove .git folder to start fresh
  const cleanSpinner = ora('🧹 Cleaning up repository...').start();
  try {
    if (process.platform === 'win32') {
      execSync('rmdir /s /q .git', { stdio: 'ignore' });
    } else {
      execSync('rm -rf .git', { stdio: 'ignore' });
    }
    cleanSpinner.succeed('🧹 Repository cleaned');
  } catch (error) {
    cleanSpinner.warn('⚠️  Could not remove .git folder');
  }

  // Update package.json with new app name
  const packagePath = path.join(projectPath, 'package.json');
  if (fs.existsSync(packagePath)) {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    packageJson.name = answers.appName;
    packageJson.version = '0.1.0';
    packageJson.private = true;
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
  }

  // Create .env.local file
  if (answers.createEnv) {
    const envSpinner = ora('📝 Creating environment file...').start();
    const envContent = `# Clerk Authentication Keys
# Get these from https://clerk.com after creating an application
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here

# Optional: Customize sign-in/sign-up URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Optional: After sign-in/sign-up redirect URLs
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard`;

    fs.writeFileSync('.env.local', envContent);
    envSpinner.succeed('📝 Environment file created');
  }

  // Install dependencies
  if (answers.installDeps) {
    const installSpinner = ora('📥 Installing dependencies...').start();
    try {
      execSync('npm install', { stdio: 'ignore' });
      installSpinner.succeed('📥 Dependencies installed successfully');
    } catch (error) {
      installSpinner.fail('❌ Failed to install dependencies');
      console.log(chalk.yellow('💡 You can install them manually with: npm install'));
    }
  }

  // Initialize git repository
  const gitSpinner = ora('🔗 Initializing git repository...').start();
  try {
    execSync('git init', { stdio: 'ignore' });
    execSync('git add .', { stdio: 'ignore' });
    execSync('git commit -m "Initial commit from create-yuv-app"', { stdio: 'ignore' });
    gitSpinner.succeed('🔗 Git repository initialized');
  } catch (error) {
    gitSpinner.warn('⚠️  Could not initialize git repository');
  }

  // Success message
  console.log('');
  console.log(chalk.green('✅ Success! Your app has been created.'));
  console.log('');
  console.log(chalk.cyan('📁 Project created at:'), chalk.white(projectPath));
  console.log('');
  console.log(chalk.yellow('🚀 Next Steps:'));
  console.log(`   ${chalk.gray('1.')} cd ${projectName}`);
  
  if (answers.createEnv) {
    console.log(`   ${chalk.gray('2.')} Set up your Clerk keys in .env.local`);
    console.log(`      ${chalk.blue('→')} Visit https://clerk.com to get your keys`);
  }
  
  if (!answers.installDeps) {
    console.log(`   ${chalk.gray('3.')} npm install`);
  }
  
  console.log(`   ${chalk.gray(answers.installDeps && answers.createEnv ? '3.' : '4.')} npm run dev`);
  console.log('');
  console.log(chalk.gray('📚 Documentation: https://github.com/hoodini/nextjs-clerk-shadcn-boilerplate'));
  console.log('');
  console.log(chalk.magenta('💜 Made with ❤️  by Yuval Avidani - YUV.AI'));
  console.log(chalk.gray('   🐦 Twitter: @yuvalav'));
  console.log(chalk.gray('   🌐 Website: https://yuv.ai'));
  console.log('');
}

program
  .version('1.0.0')
  .description('Create a new Next.js app with Clerk auth and Shadcn/ui')
  .argument('<project-name>', 'name of the project')
  .action(createApp);

program.parse();