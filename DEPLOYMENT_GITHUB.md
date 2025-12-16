# GitHub Deployment Instructions

## Step-by-Step Guide to Deploy to GitHub Pages

### Prerequisites
- GitHub account
- Git installed on your computer
- Your website files ready

### 1. Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and log in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Name your repository (e.g., "my-dynamic-website" or "portfolio")
4. Make sure it's set to "Public" (required for free GitHub Pages)
5. **DO NOT** initialize with README, .gitignore, or license (we already have files)
6. Click "Create repository"

### 2. Connect Your Local Repository to GitHub

Run these commands in your terminal (replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your actual GitHub username and repository name):

```bash
# Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

# Verify the remote was added correctly
git remote -v

# Push your code to GitHub
git branch -M main
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on the "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"

### 4. Access Your Live Website

- GitHub will provide you with a URL like: `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`
- It may take a few minutes for the site to be available
- You'll see a green checkmark when the deployment is successful

### 5. Making Updates

Whenever you make changes to your website:

```bash
# Add changes to staging
git add .

# Commit changes with a descriptive message
git commit -m "Update website content"

# Push to GitHub (will automatically trigger redeployment)
git push origin main
```

## Example Commands for This Project

```bash
# Navigate to your project directory
cd "c:\Users\bharatnarang\OneDrive - Microsoft\code\website"

# Add GitHub remote (replace with your actual repository URL)
git remote add origin https://github.com/YOUR_USERNAME/my-dynamic-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Important Notes

- Your website will be publicly accessible once deployed
- GitHub Pages has a 1GB storage limit
- Changes may take a few minutes to appear on the live site
- Custom domains can be configured in the Pages settings
- HTTPS is automatically enabled for GitHub Pages sites

## Troubleshooting

### Common Issues:

1. **Repository not found**: Make sure the repository URL is correct
2. **Permission denied**: You may need to authenticate with GitHub (use personal access token)
3. **Site not loading**: Check that the main branch contains an `index.html` file
4. **Changes not appearing**: Clear your browser cache or wait a few minutes for deployment

### Alternative: GitHub Desktop

If you prefer a GUI approach:
1. Download GitHub Desktop from [desktop.github.com](https://desktop.github.com)
2. Install and sign in with your GitHub account
3. Click "Add an Existing Repository from your Hard Drive"
4. Select your website folder
5. Click "Publish repository" to create the GitHub repository
6. Enable GitHub Pages in the repository settings

Your website should now be live on GitHub Pages! 🚀