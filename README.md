# Frontend Mentor - FAQ accordion solution

This is a solution to the [FAQ accordion challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz).

## Overview

### Screenshots

## Desktop-design

![Screenshot](./screenshots/desktop.png)

## Mobile-design

![Screenshot](./screenshots/mobile.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

-- HTML -- 
- Semantic HTML5 markup
- Accessible accordion pattern

-- CSS -- 
- CSS custom properties
- Flexbox
- CSS Grid for smooth accordion animation
- Mobile-first workflow
- Custom animations
- Pseudo-elements
- `prefers-reduced-motion` support
- @media (hover: hover) for touch devices
- Responsive design with `clamp()`

-- JS --
- DOM manipulation
- ARIA state management
- Event handling

-- ACCESSIBILITY -- 
- Keyboard navigation
- ARIA attributes
- Screen-reader friendly structure


### What has been implemented

The HTML structure follows the BEM methodology. The list of questions is implemented using an "accordion" pattern: `<h2><btn></btn></h2>`. ARIA attributes have been added to the questions and answers to ensure accessibility. CSS Grid is used to facilitate smooth accordion animations (revealing and hiding answers). The "plus" and "minus" icons are created using the `::before` pseudo-element, which helps avoid redundant HTML markup. For users who prefer reduced screen motion, animations are disabled via the `@media (prefers-reduced-motion)` media query.

The accordion state is toggled using JavaScript: the `classList.toggle` method adds a modifier to the question wrapper (`.questions__question`). Additionally, JavaScript updates the `aria-expanded` attribute (via `setAttribute`), ensuring that users of assistive technologies always have up-to-date information regarding the element's state.

Author's note (IIIRNBY): In addition to the original design, animated lines (implemented via `::before`) appear beneath links when hovered over. Furthermore, when hovering over a card's heading, the star icon begins to rotate (using `transform: rotate()`).
*Note: Animations are disabled if the `prefers-reduced-motion: reduce` setting is enabled in the user's system.

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@IIIRNBY](https://www.frontendmentor.io/profile/IIIRNBY)
