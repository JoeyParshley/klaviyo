# Project Setup Guide

This guide will help you set up the GitHub repository, project board, and issues for the Klaviyo Design System POC.

## Step 1: Initialize GitHub Repository

### If repository doesn't exist yet:

1. **Create a new repository on GitHub**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `klaviyo-design-system-poc` (or your preferred name)
   - Description: "Design System POC built incrementally with GitHub Issues"
   - Choose Public or Private
   - **Don't** initialize with README, .gitignore, or license (we already have these)

2. **Connect your local repository**
   ```bash
   cd /Users/josephkparshleyiii/Documents/projects/klaviyo
   
   # If git is not initialized
   git init
   
   # Add remote (replace YOUR_USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR_USERNAME/klaviyo-design-system-poc.git
   
   # Or if using SSH
   git remote add origin git@github.com:YOUR_USERNAME/klaviyo-design-system-poc.git
   
   # Stage all files
   git add .
   
   # Make initial commit
   git commit -m "Initial commit: Reset project for issue-driven development"
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

### If repository already exists:

```bash
# Make sure you're on the main branch
git checkout main

# Stage all changes
git add .

# Commit the reset
git commit -m "Reset project: Start fresh with issue-driven approach"

# Push changes
git push origin main
```

## Step 2: Create GitHub Project Board

1. **Navigate to your repository on GitHub**
2. **Click on "Projects" tab** (or go to `https://github.com/YOUR_USERNAME/REPO_NAME/projects`)
3. **Click "New project"**
4. **Choose "Board" template**
5. **Name it**: "Klaviyo Design System POC"
6. **Add columns**:
   - 📋 Backlog
   - 📝 To Do
   - 🔄 In Progress
   - 👀 Review
   - ✅ Done

## Step 3: Create Labels

1. **Go to Issues → Labels** in your repository
2. **Create the following labels**:

### Category Labels
- `component` - UI component work
- `charts` - Data visualization
- `motion` - Animation and transitions
- `ai` - AI features
- `design-system` - Design tokens and system
- `accessibility` - A11y improvements
- `documentation` - Documentation work
- `testing` - Testing work
- `infrastructure` - Setup and tooling

### Type Labels
- `enhancement` - New features
- `bug` - Bug fixes
- `performance` - Performance improvements
- `i18n` - Internationalization
- `developer-experience` - DX improvements

### Priority Labels
- `priority:high` - High priority
- `priority:medium` - Medium priority
- `priority:low` - Low priority

## Step 4: Create Issues

You have several options to create the issues:

### Option A: Manual Creation (Recommended for first few)

1. Go to **Issues → New issue**
2. Copy the title and description from `GITHUB_ISSUES.md`
3. Add appropriate labels
4. Add to the project board
5. Set priority/milestone if desired

### Option B: Using GitHub CLI

If you have GitHub CLI installed:

```bash
# Install GitHub CLI if needed: brew install gh

# Authenticate
gh auth login

# Create issues from the markdown file (you'll need to parse GITHUB_ISSUES.md)
# This would require a script - see Option C
```

### Option C: Using a Script

I can create a script to automatically create all issues. Would you like me to create one?

## Step 5: Organize Issues in Project Board

1. **Go to your Project Board**
2. **Add issues to the board**:
   - Click "+ Add cards"
   - Search for issues by number or title
   - Add them to the "Backlog" column
3. **Prioritize issues**:
   - Drag high-priority issues to "To Do"
   - Consider dependencies (e.g., design tokens before components)

## Step 6: Start Development

### Recommended First Issues (in order):

1. **Issue #1**: Initialize GitHub Repository and Project Board ✅ (You're doing this now!)
2. **Issue #2**: Set Up CI/CD Pipeline
3. **Issue #22**: Expand Design Tokens (needed for components)
4. **Issue #4**: Add Select/Dropdown Component (or start with Button)
5. **Issue #5**: Add Textarea Component

### Working on an Issue:

1. **Move issue to "In Progress"** on the project board
2. **Create a branch**:
   ```bash
   git checkout -b issue-4-add-select-component
   ```
3. **Implement the feature** according to acceptance criteria
4. **Test thoroughly**
5. **Commit with issue reference**:
   ```bash
   git commit -m "Implement #4: Add Select/Dropdown Component"
   ```
6. **Push and create PR**:
   ```bash
   git push origin issue-4-add-select-component
   ```
   Then create a Pull Request on GitHub
7. **Move issue to "Review"** when PR is ready
8. **Move to "Done"** when merged

## Step 7: Issue Template (Optional)

Create `.github/ISSUE_TEMPLATE/feature.md`:

```markdown
---
name: Feature Request
about: Suggest a new feature or enhancement
title: '[Feature] '
labels: enhancement
assignees: ''
---

## Description
[Brief description of the feature]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Technical Notes
[Any technical considerations]

## Resources
[Links to relevant documentation, designs, etc.]
```

## Tips for Issue-Driven Development

1. **One issue at a time**: Focus on completing one issue fully before moving to the next
2. **Reference issues in commits**: Use `#issue-number` in commit messages
3. **Update documentation**: Keep README and docs updated as you add features
4. **Test as you go**: Don't skip the testing issues
5. **Review dependencies**: Some issues depend on others (e.g., design tokens before components)

## Next Steps

1. ✅ Complete this setup guide
2. Create GitHub repository (if not done)
3. Set up project board
4. Create labels
5. Create issues from `GITHUB_ISSUES.md`
6. Start with Issue #2 (CI/CD) or Issue #22 (Design Tokens)

---

Happy coding! 🚀

