# Azure Static Web Apps Deployment Instructions

## Step-by-Step Guide to Deploy to Azure Static Web Apps

### Prerequisites
- Azure account (free tier available)
- GitHub repository with your website code
- Azure CLI (optional, for command-line deployment)

### Method 1: Deploy via Azure Portal (Recommended for Beginners)

#### 1. Create Azure Static Web App

1. Go to [Azure Portal](https://portal.azure.com) and sign in
2. Click "Create a resource" or the "+" icon
3. Search for "Static Web App" and select it
4. Click "Create"

#### 2. Configure Basic Settings

Fill in the following information:

- **Subscription**: Choose your Azure subscription
- **Resource Group**: Create new or select existing (e.g., "my-website-rg")
- **Name**: Choose a unique name (e.g., "my-dynamic-website")
- **Plan Type**: Choose "Free" for personal projects
- **Region**: Select the region closest to your users
- **Source**: Select "GitHub"

#### 3. Connect to GitHub

1. Click "Sign in with GitHub" and authorize Azure
2. **Organization**: Select your GitHub username
3. **Repository**: Choose your website repository
4. **Branch**: Select "main" (or your default branch)

#### 4. Build Configuration

Since this is a static HTML/CSS/JS website:

- **Build Presets**: Select "Custom"
- **App location**: `/` (root directory)
- **Api location**: Leave empty (we don't have an API)
- **Output location**: `/` (root directory)

#### 5. Review and Create

1. Review all settings
2. Click "Review + create"
3. Click "Create" to deploy

#### 6. Monitor Deployment

- Azure will automatically create a GitHub Action workflow
- Check the "Actions" tab in your GitHub repository to monitor build progress
- Deployment typically takes 2-5 minutes

#### 7. Access Your Live Website

- Once deployed, Azure will provide a URL like: `https://your-app-name.azurestaticapps.net`
- You can find this URL in the Azure portal under your Static Web App resource

### Method 2: Deploy via Azure CLI

#### Prerequisites
Install Azure CLI from [docs.microsoft.com/cli/azure](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli)

#### Commands

```bash
# Login to Azure
az login

# Create resource group
az group create --name my-website-rg --location "East US"

# Create static web app
az staticwebapp create \
    --name my-dynamic-website \
    --resource-group my-website-rg \
    --source https://github.com/YOUR_USERNAME/YOUR_REPOSITORY \
    --location "East US2" \
    --branch main \
    --app-location "/" \
    --output-location "/"
```

### Method 3: Deploy via GitHub Actions (Manual Setup)

#### 1. Create GitHub Secret

1. In Azure Portal, go to your Static Web App
2. Go to "Manage deployment token"
3. Copy the deployment token
4. In your GitHub repository, go to Settings > Secrets and variables > Actions
5. Click "New repository secret"
6. Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
7. Value: Paste the deployment token

#### 2. Create Workflow File

Create `.github/workflows/azure-static-web-apps.yml`:

```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v3
        with:
          submodules: true
      - name: Build And Deploy
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          output_location: "/"

  close_pull_request_job:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request Job
    steps:
      - name: Close Pull Request
        id: closepullrequest
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: "close"
```

### Configuration for This Project

Since our website is a simple static HTML/CSS/JS application:

- **App Location**: `/` (all files are in the root directory)
- **Output Location**: `/` (no build process needed)
- **API Location**: Not needed (no backend API)

### Custom Domain (Optional)

#### 1. Add Custom Domain in Azure

1. In Azure Portal, go to your Static Web App
2. Click "Custom domains" in the left menu
3. Click "Add" and enter your domain name
4. Choose validation method (TXT record or CNAME)

#### 2. Configure DNS

Add the required DNS records to your domain registrar:

- **CNAME Record**: Point your subdomain to `your-app-name.azurestaticapps.net`
- **TXT Record**: For domain validation (if required)

### Environment Variables and Secrets

If your application needs environment variables:

1. In Azure Portal, go to your Static Web App
2. Click "Configuration" in the left menu
3. Add application settings as needed

### Making Updates

After initial deployment, any changes pushed to your main branch will automatically trigger a new deployment:

```bash
# Make your changes to the website files
# Add and commit changes
git add .
git commit -m "Update website"
git push origin main
```

### Monitoring and Logs

- **Build Logs**: Check GitHub Actions tab in your repository
- **Application Insights**: Can be enabled in Azure Portal for monitoring
- **Function Logs**: Available if you add Azure Functions (API)

### Benefits of Azure Static Web Apps

1. **Free Tier**: Generous free tier for personal projects
2. **Global CDN**: Automatic content delivery network
3. **Custom Domains**: Free SSL certificates
4. **Staging Environments**: Automatic staging deployments for pull requests
5. **Authentication**: Built-in authentication providers
6. **API Integration**: Easy integration with Azure Functions
7. **Form Handling**: Built-in form submission handling

### Troubleshooting

#### Common Issues:

1. **Build Fails**: Check GitHub Actions logs for errors
2. **Site Not Loading**: Verify app_location and output_location settings
3. **Custom Domain Issues**: Check DNS propagation (can take up to 48 hours)
4. **Authentication Required**: Some Azure accounts may require additional verification

#### Getting Help:

- Azure Documentation: [docs.microsoft.com/azure/static-web-apps](https://docs.microsoft.com/en-us/azure/static-web-apps/)
- Azure Support: Available through Azure Portal
- Community Forums: Stack Overflow, Azure Community

Your website should now be live on Azure Static Web Apps with automatic deployments! 🚀

### Example URLs:
- **Azure URL**: `https://my-dynamic-website.azurestaticapps.net`
- **Custom Domain** (if configured): `https://www.yourdomain.com`