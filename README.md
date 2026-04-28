# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://frontendmentor.io).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover and active states for all interactive elements
- Receive error messages and icons when fields are empty or the email is incorrectly formatted

### Screenshot

![](./screenshot.jpeg)

### Links

- Solution URL: [https://github.com](https://https://github.com/Vladimir-Sag/frontend-mentor-newbie-level-intro-component-with-signup-form)
- Live Site URL: [https://github.io](https://github.io)

## My process

### Built with

- Semantic HTML5 markup
- CSS Custom Properties (Variables)
- Flexbox and CSS Grid
- Mobile-first workflow
- Vanilla JavaScript
- Modern CSS Reset (including dvh units)

### What I learned

In this project, I improved my skills in form validation. I learned how to use `FormData` to collect user input efficiently and how to implement custom error notifications.

One thing I'm proud of is the vertical centering of the error icon using `transform`:

```css
.error-icon {
  position: absolute;
  top: 50%;
  right: 28px;
  transform: translateY(-50%);
}
```

Also, I learned how to prevent the default form submission and validate fields using JavaScript:

```js
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // validation logic here...
});
```

### Continued development

In future projects, I want to focus more on:

- **Accessibility (A11y):** Making forms even more accessible using ARIA attributes.
- **Animations:** Using Framer Motion or more complex CSS transitions.
- **Node.js tools:** Starting to use Vite or Webpack for asset optimization.

## Author

- Frontend Mentor - [@Vladimir-Sag](https://frontendmentor.io)
