
# Lab 7 – Task Board Bug-Fix and Polish Report

**Student:** Azad Renas Günaşan  
**Course:** Software Engineering  
**Project:** Week 7 – Task Board

**GitHub Repository:**  
https://github.com/azadrrenas/week7-task-board-starter

---

## 1. Introduction

The purpose of this lab was to test and fix problems in a Next.js Task Board application.

I tested the application, identified the problems, fixed them, and checked that the application worked correctly.

## 2. Smoke Test Results

I completed all six required smoke tests.

| Test | Description | Result |
|---|---|---|
| 1 | Open the task page and check the browser console. | PASS |
| 2 | Add a new task using the form. | PASS |
| 3 | Refresh the page and check if the task remains. | PASS |
| 4 | Submit an empty title and check the error message. | PASS |
| 5 | Click a task title and open its detail page. | PASS |
| 6 | Use the keyboard to navigate and add a task. | PASS |

All six smoke tests passed after the fixes.

## 3. Bugs Found and Fixes

### Bug 1 – Tasks disappeared after refreshing

**Problem:** Newly added tasks disappeared after refreshing the page.

**Cause:** The form was using local React state instead of saving tasks through the Server Action and store.

**Solution:** Connected the form to the `createTask` Server Action using `useFormState`. Tasks are now added to the store.

### Bug 2 – Empty title validation

**Problem:** The application did not display an error message when the title field was empty.

**Cause:** The form did not properly handle empty title input.

**Solution:** Added validation and an error message for the title field.

### Bug 3 – Task detail page error

**Problem:** Clicking a task title opened a 404 page.

**Cause:** The task ID from the URL was received as a string, but the store expected a number.

**Solution:** Converted the ID using `Number(params.id)` before searching for the task.

### Additional Fix – TaskCard component

Added `'use client'` to `TaskCard.tsx` because the component uses React state and click events.

## 4. Git Commits

The fixes were saved with separate Git commits:

- `Fix empty task title error message`
- `Fix task detail page id parsing`
- `Connect task form to server action`
- `Fix TaskCard client component`

The changes were successfully pushed to GitHub.

## 5. Final Verification

I ran the following commands:

- `npm run typecheck` – Successful
- `npm run build` – Successful
- `git push` – Successful

The production build completed without errors.

## 6. Conclusion

In this lab, I learned how to test a Next.js application, identify bugs, understand the data flow, and fix problems using Server Actions, validation, and Git.

All six required smoke tests passed, and the project was successfully pushed to GitHub.

