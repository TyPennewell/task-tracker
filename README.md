# Task Tracker

A simple to-do list app made with plain HTML, CSS, and JavaScript. No frameworks, nothing to install.

Claude (an AI assistant) wrote the code for this app, including the dark mode and task editing features. I'm using it to learn how HTML, CSS, and JavaScript work together.

## Try it

**[Open the app](https://typennewell.github.io/task-tracker/)** in your browser.

## What it does

- **Add tasks:** type something and press **Add** (or Enter).
- **Check tasks off:** click the checkbox when you finish one.
- **Edit tasks:** double-click a task (or click ✎) to change it. Press Enter to save or Escape to cancel.
- **Delete tasks:** remove one you don't need.
- **Filter:** show **All**, only **Active**, or only **Done** tasks.
- **Clear completed:** remove every finished task at once.
- **Remembers your list:** tasks are saved in your browser, so they're still there after a refresh.
- **Dark mode:** click the 🌙 button in the corner. It remembers your choice, and if you haven't picked one yet, it matches your computer's setting.

## How it's built

| File | Job |
|------|-----|
| `index.html` | What's on the page: the heading, form, filter buttons, and list |
| `style.css` | How it looks: colors, a centered card, and flexbox layouts |
| `script.js` | What it does: keeps tasks in an array, draws the list, and saves to `localStorage` |

## Run it on your own computer

1. Download or clone this repo.
2. Double-click `index.html` to open it in a browser.

## Ideas for next time

- Add due dates or priority tags
