# Git Setup and Push Instructions

## Step 1: Install Git (if not already installed)

1. Download Git for Windows from: https://git-scm.com/download/win
2. Run the installer and follow the setup wizard
3. Restart your terminal/command prompt after installation

## Step 2: Push to GitHub

### Option A: Use the Automated Script (Easiest)

1. **Double-click `PUSH TO GITHUB.bat`** after installing Git
2. Follow the prompts

### Option B: Manual Commands

Open PowerShell or Command Prompt in the Netflix folder and run these commands:

```bash
# Navigate to project folder
cd C:\Users\Asus\Desktop\Netflix

# Initialize git repository (if not already initialized)
git init

# Add remote repository
git remote add origin https://github.com/souravmk499/sourav-s-First-dashboard.git

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Netflix Clone with Login, Signup, and Movie Browsing"

# Push to GitHub
git push -u origin main
```

**Note**: If you get an error about branch name, try:
```bash
git branch -M main
git push -u origin main
```

Or if your default branch is `master`:
```bash
git push -u origin master
```

## Step 3: Authentication

When pushing, GitHub may ask for credentials:
- **Username**: Your GitHub username (souravmk499)
- **Password**: Use a Personal Access Token (not your GitHub password)

### Create Personal Access Token:
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token and use it as your password when pushing

## Troubleshooting

### If remote already exists:
```bash
git remote remove origin
git remote add origin https://github.com/souravmk499/sourav-s-First-dashboard.git
```

### If you need to force push (be careful!):
```bash
git push -u origin main --force
```
