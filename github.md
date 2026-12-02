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
