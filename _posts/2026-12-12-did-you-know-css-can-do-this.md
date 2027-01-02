---
layout: post
title: "Did you know CSS can do this?"
description: Paint soft, colourful backgrounds by looking at them, then copy the CSS. Gradient Painter and Fancy Gradients, all grown up and working together.
image: https://www.druewilding.com/assets/images/did-you-know-css-can-do-this/og-image.jpg
tags: [creative-coding]
series: klods
mastodon: https://tech.lgbt/@druewilding/117773467090232808
---

A few years ago at work, we were importing large background images, and i was sure CSS could draw them instead. So one evening in February 2024 i made [Fancy Gradients](https://www.druewilding.com/fancy-gradients/) to show off some CSS gradient ideas, then [Gradient Painter](https://www.druewilding.com/gradient-painter/) to paint my own. The last three commits that night are called _"final tweaks before bed"_, _"come on i need to sleep"_ and _"add a couple more just for fun"_ 😂

## Before and after

When i wrote about [klods](/2026/11/21/building-with-bricks.html), these two were my examples of what my sites looked like when i didn't bother to style them.

Here's where they started:

![Fancy Gradients before: a heading, a row of thumbnails and a big gradient, all in the browser's default font](/assets/images/building-with-bricks/before-fancy-gradients.jpg)

![Gradient Painter before: a row of colour swatches, a plain dropdown, soft blobs of purple, turquoise and red on the canvas, and three grey browser buttons](/assets/images/building-with-bricks/before-gradient-painter.jpg)

And here they are now, built with klods bricks:

![Fancy Gradients now, in dark mode: a big title, a grid of gradient cards on the left, from today, bubbles and bullseye to nebula, and nebula shown big on the right in purple and teal](/assets/images/did-you-know-css-can-do-this/after-fancy-gradients.jpg)

![Gradient Painter now, in dark mode: a big title, a panel with the kinds of gradient and today's colours, and soft blobs of purple, turquoise and red on the canvas, each with a dot in the middle](/assets/images/did-you-know-css-can-do-this/after-gradient-painter.jpg)

## I need to see it

I'm dyslexic, and words and numbers don't mean much to me. I need to see things. So i want to make a background by looking at it, and then get the CSS to use anywhere else.

## Painting with blobs

Click anywhere on the picture to put down a blob of colour, then drag it about. Each blob is one `radial-gradient` that fades away to nothing, and CSS will stack as many of them as you like. This is nebula, one of my favourites:

![Gradient Painter with nebula: purple fading to teal, with a magenta, a cyan and a blue dot where the three blobs are, and the buttons underneath](/assets/images/did-you-know-css-can-do-this/nebula.jpg)

Here's the CSS that makes it:

```css
.fancy {
  background-color: #3a2d5d;
  background-image:
    radial-gradient(circle at 30% 30%, #ff00ff99, transparent 70%),
    radial-gradient(circle at 80% 60%, #00ffff99, transparent 60%),
    radial-gradient(circle at 10% 80%, #0000ff99, transparent 50%);
}
```

The `at 30% 30%` says where the blob goes, and `transparent 70%` says how far it reaches before it fades out. The `99` on the end of each colour makes it a little see-through, so the blobs blend into each other.

## Lines, rings and wheels

CSS has three more kinds of gradient, and the painter does them all. Each has a bar of colour stops underneath: click the bar to add a colour, and drag the dots to move them.

### Linear

Colours in a line. Put two stops in the same place and you get a sharp edge instead of a fade. That's the trick in horizon: the pink sky stops at 58%, and the sea starts right there.

![Gradient Painter with horizon: a blue sky fading to pink, then a sharp line and a deep blue sea. The colour stops bar underneath has two dots next to each other where the line is](/assets/images/did-you-know-css-can-do-this/horizon.jpg)

```css
.fancy {
  background-image: linear-gradient(180deg, #7ec8f2 0%, #ffd6e0 58%, #1e6f99 58%, #0b2545 100%);
}
```

### Radial

Colours in rings, from a middle you can move by clicking the picture. This is eclipse: a dark circle with a bright, glowing edge.

![Gradient Painter with eclipse: a dark circle in the middle with a pale yellow rim, fading out through orange and pink into dark purple. The colour stops bar shows the sharp step from dark to pale yellow](/assets/images/did-you-know-css-can-do-this/eclipse.jpg)

```css
.fancy {
  background-image: radial-gradient(
    circle at 50% 50%,
    #0b0221 0%,
    #0b0221 16%,
    #fff3c4 17%,
    #ffab4a 22%,
    #b0306a 38%,
    #2a0b45 60%,
    #0b0221 100%
  );
}
```

### Conic

Colours round a middle, like a colour wheel. Drag across the picture to turn it. This is spectrum, another favourite:

![Gradient Painter with spectrum: a colour wheel of pink, orange, green, teal, blue and purple meeting in the middle, with seven colour stops on the bar underneath](/assets/images/did-you-know-css-can-do-this/spectrum.jpg)

```css
.fancy {
  background-image: conic-gradient(
    from 0deg at 50% 50%,
    #ff5e7e 0%,
    #ffc75e 17%,
    #a8f06a 33%,
    #5ee6d8 50%,
    #5e8bff 67%,
    #c65eff 83%,
    #ff5e7e 100%
  );
}
```

## A gallery of ideas

Fancy Gradients is a gallery of ideas. Pick one to see it big, with its CSS underneath and a button to copy it.

The first one is different every day. It's made from the day's colours from [Daily Color](https://www.druewilding.com/daily-color/), like [this site](/2026/11/17/redesigning-my-site.html), [my wallpaper](/2026/11/30/a-new-splash-of-colour-every-day.html) and [my dashboard](/2026/12/11/dayglow.html). I've been finding ways to bring more colour into my life lately, and this is one more.

![Fancy Gradients with today picked: a soft glow of pink and lilac over a deep plum corner, with the gradient cards on the left. Underneath it says "the colours of 12 December, from daily-color", with a dance switch and buttons to remix in the painter, full screen and surprise me](/assets/images/did-you-know-css-can-do-this/today.jpg)

There are a few more things to try:

- **Dance** makes the blobs drift and the lines and wheels turn
- **Surprise me** makes a brand new gradient
- **Full screen** fills the whole screen with it

## Remix it, keep it

They used to be two separate HTML pages, each with a link to the other at the bottom: not really a site at all. Now they're a minisite, with a menu at the top to go between them, and the same look and code underneath.

Every gradient in the gallery has a _remix in the painter_ button. Change whatever you like, then _keep it_: give it a name, and it joins the gallery in your browser.

![The keep it dialog over the painter: a preview of the painting, a box saying nebula 2 under "what's it called?", and the buttons cancel and keep it](/assets/images/did-you-know-css-can-do-this/keep-it.jpg)

## Paint one and share it

Every gradient lives in the page's address, so you can copy the link and paste it anywhere to share it.

- [Fancy Gradients](https://www.druewilding.com/fancy-gradients/) to find one you like
- [Gradient Painter](https://www.druewilding.com/gradient-painter/) to paint your own

Paint one and share the link on Mastodon. The code is on GitHub, for [Fancy Gradients](https://github.com/druewilding/fancy-gradients) and [Gradient Painter](https://github.com/druewilding/gradient-painter).
