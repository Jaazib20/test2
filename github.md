# Git Commands – Lab 2 & Lab 3

## Lab 2 – Git Setup

| Command | What it does |
|---|---|
| `git --version` | Check if Git is installed |
| `sudo apt update` | Update package information |
| `sudo apt install git -y` | Install Git |
| `git config --global user.name "Your Name"` | Set your Git username |
| `git config --global user.email "your@email.com"` | Set your Git email |
| `git init` | Create a local Git repository |
| `git add .` | Stage all files |
| `git commit -m "Initial commit"` | Save changes locally |
| `sudo apt install gh` | Install GitHub CLI |
| `gh auth login` | Login to GitHub |
| `git remote add origin <URL>` | Connect to GitHub |
| `git push -u origin master` | Push master branch to GitHub |

### Lab 2 – First Time Push

```bash
git init
git add .
git commit -m "Initial commit"
gh auth login
git remote add origin <GitHub-Repository-URL>
git push -u origin master
```

## Lab 3 – Git Branching

| Command | What it does |
|---|---|
| `git checkout -b feature/product-crud` | Create and switch to a new branch |
| `git add .` | Stage changes |
| `git commit -m "Added CRUD"` | Save changes |
| `git push -u origin feature/product-crud` | Push new branch to GitHub |
| `git checkout master` | Switch to master |
| `git merge feature/product-crud` | Merge feature branch into master |
| `git push origin master` | Push updated master to GitHub |

### Lab 3 – Feature Branch Workflow

```bash
git checkout -b feature/product-crud
git add .
git commit -m "Refactored routes and added PUT/DELETE"
git push -u origin feature/product-crud

git checkout master
git merge feature/product-crud
git push origin master
```

## Remember

- `init` = start Git
- `add` = stage files
- `commit` = save locally
- `remote` = connect to GitHub
- `push` = upload to GitHub
- `pull` = get changes from GitHub
- `checkout -b` = create and switch branch
- `merge` = combine branches
- `gh auth login` = authenticate with GitHub

**Note:** Some repositories use `main` instead of `master`. Use the branch name your repository has.



Additional
# Git & GitHub Commands Cheatsheet

## 1. Check Git

```bash
git status
```
Check current branch, changes and conflicts.

```bash
git branch
```
List local branches.

```bash
git log --oneline
```
View commit history.

## 2. Set Up a Repository

```bash
git init
```
Initialise Git in the current folder.

```bash
git clone <repository-url>
```
Download a GitHub repository.

```bash
git remote add origin <repository-url>
```
Connect local Git to GitHub.

```bash
git remote -v
```
Check the remote repository URL.

```bash
git remote set-url origin <repository-url>
```
Change the remote URL.

## 3. Save Changes

```bash
git add .
```
Stage all changes in the current folder.

```bash
git add <filename>
```
Stage a specific file.

```bash
git commit -m "Your commit message"
```
Save staged changes as a commit.

```bash
git diff
```
View unstaged changes.

```bash
git diff --staged
```
View staged changes.

## 4. Branches

```bash
git branch
```
List branches.

```bash
git checkout -b <branch-name>
```
Create and switch to a new branch.

```bash
git checkout <branch-name>
```
Switch branches.

```bash
git switch <branch-name>
```
Switch branches using the newer command.

```bash
git branch -d <branch-name>
```
Delete a merged local branch.

## 5. Push to GitHub

```bash
git push -u origin <branch-name>
```
First push of a branch and set upstream tracking.

```bash
git push
```
Push commits to the tracked remote branch.

```bash
git push origin <branch-name>
```
Push a specific branch.

## 6. Pull from GitHub

```bash
git pull
```
Download and integrate remote changes.

```bash
git pull origin <branch-name>
```
Pull from a specific remote branch.

```bash
git pull --rebase origin <branch-name>
```
Rebase local commits on top of the remote branch.

## 7. Merge Branches

```bash
git checkout main
```
Switch to main.

```bash
git merge <branch-name>
```
Merge another branch into the current branch.

```bash
git push origin main
```
Push the updated main branch.

## 8. Undo and Fix

```bash
git restore <filename>
```
Discard unstaged changes in a file.

```bash
git restore --staged <filename>
```
Unstage a file.

```bash
git revert <commit-id>
```
Create a new commit that reverses a previous commit.

```bash
git rebase --continue
```
Continue a rebase after resolving conflicts.

```bash
git rebase --abort
```
Cancel an in-progress rebase.

## 9. Common Git Errors

| Error | Meaning |
|---|---|
| `not a git repository` | Wrong folder or Git not initialised |
| `src refspec does not match` | Branch name is wrong or no commit exists |
| `origin does not appear to be a git repository` | Remote is missing or incorrect |
| `non-fast-forward` | Local branch is behind the remote |
| `unmerged files` | Merge conflict needs to be resolved |
| `Authentication failed` | GitHub credentials need attention |

## 10. Everyday Workflow

```bash
git status
git add .
git commit -m "Describe your changes"
git push
```

## Remember

- `add` = stage changes
- `commit` = save changes locally
- `push` = upload commits to GitHub
- `pull` = get and integrate remote changes
- `clone` = download a repository
- `branch` = separate line of development
- `merge` = combine branches
