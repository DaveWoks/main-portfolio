# Portfolio Design System

## Purpose

Define the visual and interaction standards for the portfolio.

Every section, component, and interaction must follow this document.

---

# Design Principles

The design system should feel:

* Intentional
* Structured
* Confident
* Technical
* Premium
* Calm

Avoid:

* Trendy
* Loud
* Decorative
* Flashy

---

# Design Inspiration

Blend inspiration from:

* MONOLOG
* Linear
* Vercel
* Apple

The result should feel:

* Minimal but not empty
* Technical but not cold
* Premium but not flashy
* Elegant but not artistic

---

# Color Tokens

## Background

```css id="yjlwm7"
--background: #0A0A0A;
```

---

## Surface

```css id="50yynm"
--surface-1: #111111;
--surface-2: #171717;
```

---

## Text

```css id="obtx6q"
--text-primary: #FFFFFF;
--text-secondary: #A1A1AA;
```

---

## Accent

```css id="2hr6jb"
--accent: #3B82F6;
```

Use only one accent color.

Accent should be used sparingly.

---

# Typography

## Font

Inter Display, used site-wide for headings and body.

Loaded through `next/font/google` as Inter with the optical size axis, set to its display size (`opsz` 32).

---

## Headings

Every heading is lowercase and bold (700).

Lowercase is applied in CSS (`text-transform`), so the copy keeps its normal casing for screen readers and search.

---

# Typography Scale

## Hero

```txt id="92qnxd"
72px to 96px
```

---

## Section Headings

```txt id="7cwmdq"
40px to 56px
```

---

## Subheadings

```txt id="cvmr1u"
24px to 32px
```

---

## Body Text

```txt id="hfsq0w"
18px to 20px
```

---

## Supporting Text

```txt id="bfxlkv"
14px to 16px
```

---

# Font Weights

Preferred:

```txt id="7gs2t6"
400
500
600
700
```

Avoid excessive use of:

```txt id="07krlu"
100
200
800
900
```

---

# Layout Grid

## Content Width

Standard:

```txt id="epjlwm"
1200px
```

---

## Reading Width

```txt id="1bqth4"
700px to 800px
```

---

# Spacing System

## Small

```txt id="8kqv9z"
8px
16px
24px
```

---

## Medium

```txt id="p7r6dx"
32px
48px
64px
```

---

## Large

```txt id="pyl1n7"
80px
120px
160px
200px
```

---

# Section Rhythm

Desktop:

```txt id="6yhk7m"
120px to 200px
```

between major sections.

---

Mobile:

```txt id="tjlwm5"
80px to 120px
```

between major sections.

---

# Border Radius

Use consistently.

Preferred:

```txt id="o3v8zr"
12px
16px
20px
```

Avoid mixing many radius values.

---

# Shadows

Subtle only.

Prefer:

```txt id="m6s1qt"
soft elevation
```

Avoid:

```txt id="3tn1gv"
heavy shadows
```

---

# Buttons

## Primary

Purpose:

Primary action.

Example:

View Work

Contact Me

---

## Secondary

Purpose:

Supporting action.

Example:

Learn More

Explore Process

---

# Cards

Cards should:

* Support content
* Not dominate content

Typography remains primary.

---

# Navigation

Navigation should:

* Remain simple
* Remain visible
* Stay unobtrusive

Avoid large navigation systems.

---

# Motion System

## Philosophy

Everything moves.

Nothing dances.

---

# Allowed Motion

Fade

Reveal

Slide

Stagger

Subtle Scale

---

# Avoid

Bounce

Spin

Elastic effects

Attention seeking animation

---

# Timing

Fast:

```txt id="pjlwm6"
150ms to 250ms
```

---

Standard:

```txt id="e0tb6f"
250ms to 400ms
```

---

Large Transitions:

```txt id="kjlwm4"
400ms to 800ms
```

---

# Audience Mode Transition

When switching audience mode:

Fade Out

↓

Update Content

↓

Fade In

Duration:

```txt id="jlwmv3"
200ms to 400ms
```

---

# Responsive Rules

Mobile First.

Every component must:

* Work on mobile
* Work on tablet
* Work on desktop

Never design desktop first.

---

# Accessibility Rules

Maintain:

* Keyboard accessibility
* Visible focus states
* Sufficient contrast
* Semantic HTML

Accessibility is mandatory.

---

# Component Standards

Every component should be:

* Reusable
* Composable
* Responsive
* Accessible

Avoid one off components whenever possible.

---

# Success Criteria

The portfolio should feel:

* Premium
* Structured
* Thoughtful
* Confident

Visitors should notice:

The thinking before the visuals.

The content before the effects.

The experience before the technology.
