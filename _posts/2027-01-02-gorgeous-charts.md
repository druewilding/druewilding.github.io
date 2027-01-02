---
layout: post
title: "Gorgeous charts from a few lines of code"
description: I thought i needed Chart.js to make good charts, until i found out how much HTML, CSS and SVG can do by themselves
image: https://www.druewilding.com/assets/images/gorgeous-charts/og-image.jpg
tags: [creative-coding]
series: klods
toc_depth: 3
---

I use [Chart.js](https://www.chartjs.org/) for projects at my day job, and i thought it was the only way to make good charts. I didn't realise how much you can do with just HTML, CSS and SVG.

<div class="post-chart">
<p class="post-chart__title">Cups of tea and coffee</p>
{% include klods-charts/cups.html %}
</div>

This isn't a picture. It's a real chart, and you can point at a column to see how many cups it was. It's made with [klods](/klods/), my tiny component library, with no chart library behind it, and no JavaScript running in your browser to draw it.

All the numbers in this post are made up.

## Tuppence needed charts

It started with [Tuppence](/2026/12/31/tuppence.html), my self-hosted money tracker. I wanted it to have lots of good charts from the very beginning, and this one is my favourite:

![Tuppence's Trends page, with a chart called "This month so far". A solid green line climbs to €1,713 on 16 December, just under a dashed line for what's usual, which carries on to €2,445 at the end of the month](/assets/images/gorgeous-charts/trend.jpg)

<p align="center"><em>This month so far, compared with a typical month</em></p>

The solid line is what i've spent so far in a month, and the dashed one is where i'd usually be. I've never seen this about my money before, and i'm sure it will motivate me to stay on track.

There are charts all over Tuppence now, from tiny lines beside each account to a big donut of the plan until payday:

![Three phones showing Tuppence. The home page, with a tiny line beside each account. A plan, with a donut chart of what the money is for, and €206.54 to spare. And the Trends page, with columns for the money in and out each month](/assets/images/gorgeous-charts/phones.jpg)

<p align="center"><em>Big and small charts</em></p>

### My numbers stay at home

It's really important to me that Tuppence's numbers stay on Tuppence's own server. The server draws the charts itself, and the pages load nothing from any other site. So there's no chart service that gets to see what i spend, and no data gets leaked along the way.

(If you choose to [connect an AI app](/2026/12/31/tuppence.html#ai-apps-have-to-ask), it does see what it looks up. The charts don't need one.)

## A few lines of code

Here's a whole chart:

<div class="post-chart">
<p class="post-chart__title">Books read each month</p>
{% include klods-charts/books.html %}
</div>

And here's all of the code for it:

<div class="code-tabs" markdown="1">

```ts
columnChart({
  label: "Books read each month",
  items: [
    { label: "Jan", value: 4, amount: "4 books" },
    { label: "Feb", value: 2, amount: "2 books" },
    { label: "Mar", value: 5, amount: "5 books" },
    { label: "Apr", value: 3, amount: "3 books" },
    { label: "May", value: 7, amount: "7 books" },
    { label: "Jun", value: 6, amount: "6 books" },
  ],
});
```

```ruby
column_chart({
  label: "Books read each month",
  items: [
    { label: "Jan", value: 4, amount: "4 books" },
    { label: "Feb", value: 2, amount: "2 books" },
    { label: "Mar", value: 5, amount: "5 books" },
    { label: "Apr", value: 3, amount: "3 books" },
    { label: "May", value: 7, amount: "7 books" },
    { label: "Jun", value: 6, amount: "6 books" },
  ],
})
```

```html
{% include klods-charts/books.html %}
```

</div>

That's it! You don't have to say how big it is, which numbers go up the side, or what colour anything should be. Ruby is just as short, and the HTML is what they both make for you.

That's nearly all of the code in this post, because i'd rather show you the charts. The code for all of them is in [the docs](/klods/docs/#charts).

## All the charts

### Columns

You've already seen plain columns, and columns side by side. They can also go below zero, for the months when things don't go to plan:

<div class="post-chart">
<p class="post-chart__title">Saved each month</p>
{% include klods-charts/saved.html %}
</div>

### Lines

A line can change colour when it goes below zero, too:

<div class="post-chart">
<p class="post-chart__title">Temperature in the garden</p>
{% include klods-charts/winter.html %}
</div>

And here's my favourite one from Tuppence again, this time as a real chart. The line goes up in steps, because it's a total that only changes when you spend something:

<div class="post-chart">
<p class="post-chart__title">Spending in June, compared with a typical month</p>
{% include klods-charts/trend.html %}
</div>

### Sparklines

These are tiny lines that go beside a number, to show which way it's heading:

<div class="post-chart">
{% include klods-charts/sparklines.html %}
</div>

### Donuts

A donut shows how a whole is shared out. The list beside it says the same in words, and moves underneath when there isn't enough room:

<div class="post-chart">
<p class="post-chart__title">A yarn stash</p>
{% include klods-charts/yarn.html %}
</div>

### Bars

Bars are good for comparing things with longer names. The little mark on each one shows what's usual, so you can see straight away that there's been a lot of eating out:

<div class="post-chart">
<p class="post-chart__title">Spending, compared with a typical month</p>
{% include klods-charts/budget.html %}
</div>

## What you get for free

- **Colours that go together.** All the charts so far are in klods' default colours. Every klods theme has its own set, and you can [choose your own](#your-own-colours), too.
- **Words, not only pictures.** Columns, lines and bars are lists underneath, so a screen reader can read out every amount.
- **Room for a small phone.** When it gets tight, the names of the months shrink to one letter, all together.
- **Dark mode.** The charts follow your light or dark setting, like everything else in klods.

## Fun little problems

A few little things that were fun to solve:

- **A curve that never lies.** A smooth line can easily swing past the numbers it's drawn through. On a chart of my bank account, that would show money that was never there! So klods' curves never go higher or lower than the real numbers.
- **Two colours in one line.** The garden's temperature is really the same line drawn twice, in two colours. One copy only shows what's above zero, and the other only what's below.
- **Shorter names, with only CSS.** The first letter of each month always stays, and a [container query](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries) hides the rest when there's no room.

## Tuppence made klods better

Tuppence got its charts first, and they were its very own. When i [wrote about it](/2026/12/31/tuppence.html#new-ideas-for-klods) on New Year's Eve, "charts that work without any JavaScript" was at the top of my list of ideas for klods. The next day, they moved in.

Then Tuppence could throw its own ones away. Its CSS for charts went from 650 lines to 187, and none of the lines that are left draw a chart. The charts didn't change much. There just aren't two copies of everything any more, and now anyone can use them.

So Tuppence has made klods better, in the same way as [my other sites](/2026/11/21/building-with-bricks.html#improving-klods-by-using-it) did before it. Klods grows out of real things that i need.

## Your own colours

Here's the yarn stash again, but this time the colours come from [Daily Color](/daily-color/), like the rest of this site:

<div class="post-chart daily-chart">
<p class="post-chart__title">The same yarn stash, in the colours of the day</p>
{% include klods-charts/yarn.html %}
</div>

The chart itself is exactly the same. Each colour is a CSS custom property, so all you have to do is set the ones you want to change. These are the light mode ones from the day i published this post:

```css
.daily-chart {
  --klods-chart-1: #13817c;
  --klods-chart-2: #71102e;
  --klods-chart-3: #be7c1d;
  --klods-chart-4: #322f7f;
  --klods-chart-5: #a474c7;
}
```

The first colour is the day's own, and the second is its opposite. The others are picked so that you can tell neighbours apart, even if you're red-green colour blind. Roll the dice at the top of the page, and watch this chart change!

## Try them

- **All the charts, with their code:** [the klods docs](/klods/docs/#charts)
- **For JavaScript and TypeScript:** [klods-css](https://www.npmjs.com/package/klods-css) and [klods-js](https://www.npmjs.com/package/klods-js)
- **For Ruby:** [klods-ruby](https://rubygems.org/gems/klods-ruby)

They're made for small, everyday charts. If you need zooming, scatter plots or thousands of points, a real chart library is still the way to go.

What would you make a chart of? And is there a kind that you're missing? Let me know, or [open an issue](https://github.com/druewilding/klods/issues).
