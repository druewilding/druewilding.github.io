---
layout: post
title: "A new splash of colour every day"
description: A wallpaper that changes colour every night, lock screen and all
image: https://www.druewilding.com/assets/images/a-new-splash-of-colour-every-day/og-image.jpg
tags: [creative-coding]
mastodon: https://tech.lgbt/@druewilding/117706395359217121
---

I love colour and light. I like having colour in my life: colourful clothes, dyed hair. That's quite a change from an earlier part of my life, when i used to wear all black.

[Daily Color](/daily-color/) gives every day its own colour, and this site changes every day to match (there's more about that in [the redesign](/2026/11/17/redesigning-my-site.html)). Now my computer does too.

## Northern lights

For the last few weeks, my desktop picture has been this one: the northern lights, taken recently in Norway.

![Me, a dark silhouette standing on a snowy rock, under wide green bands of the northern lights in a starry sky](/assets/images/a-new-splash-of-colour-every-day/dafjord.jpg)

<p align="center"><em>Me at Dåfjord, near Tromsø, 14 November 2026</em></p>

## Silk, not paint chips

I brought Claude a few ideas: paint chips like the ones in a DIY shop, gradients between the colours, overlapping circles. Claude came up with the winner: soft folds of colour, like silk. And when i saw a few of them, they reminded me of the northern lights.

## Try it

Open [the wallpaper](https://www.druewilding.com/daily-color/wallpaper) full screen to see today's. Add to the address to see other days:

- [`?date=2027-01-01`](https://www.druewilding.com/daily-color/wallpaper?date=2027-01-01) for any date
- [`?date=tomorrow`](https://www.druewilding.com/daily-color/wallpaper?date=tomorrow), or [`today`](https://www.druewilding.com/daily-color/wallpaper?date=today), or [`yesterday`](https://www.druewilding.com/daily-color/wallpaper?date=yesterday)
- [`?date=random`](https://www.druewilding.com/daily-color/wallpaper?date=random) for any day this century
- [`?plain`](https://www.druewilding.com/daily-color/wallpaper?plain) to leave the label off

Here's a beautiful one i found:

![A lilac wallpaper with a band of light curving up from the bottom, a deep plum corner and a pink glow on the right. The label says Wednesday, 23 July 2064, #c971e6](/assets/images/a-new-splash-of-colour-every-day/23-july-2064.jpg)

<p align="center"><em><a href="https://www.druewilding.com/daily-color/wallpaper?date=2064-07-23">Wednesday 23 July 2064</a></em></p>

## How it's drawn

The day's colour fills most of the screen. Around it are a deeper and a lighter shade of it, the colours next to it on the colour wheel, and a little spark of a colour from across the wheel. They're all from Daily Color's palette for that day.

The date decides where the colours sit, how the folds bend and where the light catches them. So every day has its own shape as well as its own colour, and the same day always looks the same, on any screen. The colours are mixed in [OKLab](https://bottosson.github.io/posts/oklab/), a way of describing colour that matches how we see it, so where two colours meet they stay bright instead of going muddy.

We fiddled with the grain and the dithering until i liked it. In the corner there's a small label with the day, the date and a dot of the day's pure colour, the one the whole picture grew from.

![Close up of the label on a deep blue wallpaper: Monday, 30 November 2026, and a dot of the same blue, with a faint ring, next to #1f0bf0](/assets/images/a-new-splash-of-colour-every-day/label.jpg)

## Everything matches

Here's today, 30 November, in a deep blue: my site, the Daily Color page and the wallpaper.

![Three screenshots side by side, all in the same deep blue: my homepage with a big "Drue Wilding" heading, the Daily Color page with a huge "#1f0bf0" and the colours that go with it, and the wallpaper with folds of blue and a small label in the corner](/assets/images/a-new-splash-of-colour-every-day/everything-matches.jpg)

## Making it your wallpaper

If you just want it on your desktop, [Plash](https://sindresorhus.com/plash) is a Mac app that shows a web page as your wallpaper. Give it the wallpaper's address, and if you leave it open, it changes at midnight.

But Plash can't change the lock screen. It shows the page in a window behind your desktop icons, on top of your real wallpaper, and the lock screen only ever shows the real one.

So [daily-color](https://github.com/druewilding/daily-color) has a script for Mac. It takes a picture of the wallpaper for each of your screens, at that screen's full size and sharpness, and sets it as your real wallpaper. The lock screen follows along. You'll need [Node.js](https://nodejs.org/) and Google Chrome:

```sh
git clone https://github.com/druewilding/daily-color.git
cd daily-color
npm run wallpaper -- --install
```

That sets today's wallpaper straight away, and then again every night just after midnight. If your Mac was asleep at midnight, it does it when it wakes up, and it also runs when you log in. The pictures are kept in `~/Pictures/Daily Color` for 30 days.

A few more options:

- `npm run wallpaper` sets today's once, without the nightly schedule
- `npm run wallpaper -- --plain` leaves the label off
- `npm run wallpaper -- --uninstall` stops the nightly change

## Over to you

Every day of every year has its own wallpaper, so there are a lot to find. Have a click around with [`?date=random`](https://www.druewilding.com/daily-color/wallpaper?date=random), and tell me your favourite dates on Mastodon!

The script only works on a Mac for now. If you use Windows or Linux and fancy helping me make it work there too, open [an issue on GitHub](https://github.com/druewilding/daily-color/issues) or give me a shout on Mastodon.
