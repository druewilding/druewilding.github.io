---
layout: post
title: "A smile in the sky: building a planetarium to understand the solar system"
description: Why the Moon smiled at me over the equator, and what i learned building a planetarium that goes from my back garden to the Moon
image: https://www.druewilding.com/assets/images/a-smile-in-the-sky/og-image.jpg
tags: [creative-coding]
mastodon: https://tech.lgbt/@druewilding/117696256025773200
---

In the summer of 2016 i flew overnight from Heathrow to Johannesburg. Somewhere over the middle of Africa i looked out of the window and saw a thin crescent Moon in the sky, lying on its back like a Cheshire Cat's smile. I'd never seen it that way before.

Johannesburg was even stranger. The Sun went across the sky the "wrong" way, from right to left. And at night, as far as i could tell, every star was one i'd never seen before.

I never really understood why. So, ten years later, i built a [planetarium](https://www.druewilding.com/planetarium/) to find out.

![A thin crescent Moon lying on its back like a smile, its dark side faintly lit, in a dark sky](/assets/images/a-smile-in-the-sky/smile-over-the-equator.jpg)

<p align="center"><em>The smile over the Congo, 30 July 2016</em></p>

## Why the Moon smiled

A crescent's lit side always faces the Sun, and just before dawn the Sun is hiding below the horizon. In London it climbs out at a slant, so the crescent leans over on its side. Near the equator the Sun comes straight up from below, so the lit side points straight down, and the crescent sits there smiling.

Here it is in the planetarium. These links take you to the same moment, about 04:30 in the morning on 30 July 2016 (my best guess at when i crossed the equator):

- [The Moon from the equator, over the Congo](https://www.druewilding.com/planetarium/#body=earth&lat=0&lon=21&tz=Africa/Kinshasa&t=2016-07-30T03:36:10Z&az=68.71&alt=31.36&fov=2.00&sel=moon): a smile.
- [The same Moon from Heathrow](https://www.druewilding.com/planetarium/#body=earth&lat=51.47&lon=-0.45&tz=Europe/London&t=2016-07-30T03:36:04Z&az=88.17&alt=20.80&fov=2.00&sel=moon): tipped over on its side.

The Sun going backwards has a simple answer too. From the northern half of the world you face south to see the Sun, and it goes from left to right. In Johannesburg it's in the _north_, so you face the other way, and it goes from right to left. [Here's 10am in Johannesburg](https://www.druewilding.com/planetarium/#body=earth&lat=-26.2&lon=28.05&tz=Africa/Johannesburg&t=2016-07-31T08:00:03Z&az=39.9&alt=35.0&fov=80.0): speed the time up and watch it. When i do, i really try to imagine where i am on the giant ball that is our planet, and picture the globe turning with me on it while the Sun stays still. The Sun only seems to go the other way because i'm facing the other way.

And the new stars? Most of them were just stars i'd never been far enough south to see. The [Southern Cross](https://www.druewilding.com/planetarium/#body=earth&lat=-26.2&lon=28.05&t=2016-07-31T17:00:00Z&az=206&alt=42&fov=60&sel=con:Cru) was high in the south-west. Since then the planetarium has shown me what i missed: Orion is there too, but it's on summer evenings, in [December](https://www.druewilding.com/planetarium/#body=earth&lat=-26.2&lon=28.05&t=2026-12-20T21:00:00Z&az=26&alt=55&fov=80&sel=con:Ori), not in July. It made me laugh when i saw Orion upside down in the planetarium.

## The sky from where you stand

The planetarium started as a basic sky: the Sun, the Moon, the planets and the stars where they really are, for any place and any time. Then came **Point at sky**: hold your phone up and the sky on the screen follows it. Tap a star and find out what it is.

At first the ground was a flat line. When i added the real hills and mountains, plus the sea, lakes and rivers, something clicked. With real land under it, you could see the sky turning round the Earth, with the Sun setting behind the actual hill and not just a line.

Then i wanted names on the peaks. Then towns, towers, lighthouses and observatories (it is a planetarium, after all). That's where i hit the limits of OpenStreetMap's public servers. They're run by volunteers, they're often busy, and on a bad afternoon you got no names at all. So i built a little side project, [planetarium-labels](https://github.com/druewilding/planetarium-labels): the names of the whole world cut into small squares, so the planetarium loads just what it needs, reliably. There's [a more technical post](/2026/11/29/i-casually-downloaded-the-whole-planet.html) all about it.

## One sky, all the way up

It was important to me that it should all feel like _one place_. Whether you're standing in your garden, lifting off above it, riding a satellite or standing on the Moon, it's the same sky with the same stars, in the same places.

So when you press **Lift off**, there's no cut to a separate "space" scene. You rise straight up, the land falls away, the sky turns black, and the stars stay exactly where they were. Then the view slowly tips down and there's the whole Earth below you, with the day and night line, city lights on the dark side, and the orbits of the Moon and the planets drawn round you in 3D.

![The Earth from 6,000 km up with north at the top: Europe in daylight with Copenhagen marked, North Africa below it, the night side coming in from the east, and the Milky Way behind](/assets/images/a-smile-in-the-sky/lift-off.jpg)

<p align="center"><em>6,000 km above Copenhagen</em></p>

This gave me a much better feel for sizes and distances than diagrams ever had. The Moon's orbit is enormous next to the Earth, and the planets are out there along their own paths. From the ground i'm looking out sideways across them all.

Time mattered too. Wherever you go, the clock keeps going as it was, so it always answers the question, "if i were there right now, what would i see?" That meant allowing faster-than-light travel. I didn't want to say "off to Jupiter" and then sit there for 42 minutes at the speed of light. When we do go to Jupiter, i want us to zoom straight there and see it as it is right now.

And of course, the planetarium had to have **Pluto and Charon**. I'm old enough to remember when Pluto was still a planet, and it's always been a little bit sad to me that it got demoted. I've always been fond of the pair of them. I once did a cover of Jonathan Coulton's ["I'm Your Moon"](https://youtu.be/AqzX6dLDFY0), sung by Charon to Pluto.

## Things i didn't know i'd learn

Lots of little things surprised me along the way:

- **Jupiter's moons cast shadows that aren't under them.** The shadow points straight away from the Sun, but we look from a little off to one side, so the shadow lands a little way from the moon. [Here's Io with its shadow ahead of it](https://www.druewilding.com/planetarium/#body=earth&lat=59.91&lon=10.75&t=2025-12-21T03:52:00Z&az=238.9&alt=40.9&fov=0.10&up=400&from=2025-12-21T03:52:00Z&sel=satellite:Io). After the Earth passes between the Sun and Jupiter, it's the other way round.
- **Some of Jupiter's moons are a very long way out.** Himalia and Elara are around 11 million km from Jupiter, nearly 30 times as far out as our Moon is from us. Out there the Sun tugs on them a lot, and their orbits are quite elliptical.
- **Uranus is on its side, and right now it's facing us.** Its moons go round its middle, so at the moment we see their orbits nearly face-on, like a target.
- **The Earth's spin is a nuisance for telescopes.** Zoom in on Jupiter from the ground and it slides off the screen in under half a minute. That's why telescopes have motors to follow the stars. Press Lift off instead and you hover in one spot while the Earth turns beneath you, so Jupiter stays put.
- **The Earth's phases from the Moon** go the opposite way to the Moon's phases from here. When we have a new Moon, the Moon has a full Earth.

![Jupiter up close, with its stripes, Io a tiny dot just off its left edge, and Io's shadow a small black dot on the clouds](/assets/images/a-smile-in-the-sky/io-and-its-shadow.jpg)

<p align="center"><em>Io and its shadow on Jupiter</em></p>

## What the air and the city lights hide

The planetarium only shows what you could really see. Every star is checked against how bright the sky is right behind it, so the Moon, the twilight, the air you're looking through and the glow of the towns around you all decide what shows.

It makes more difference than i'd realised. At new Moon the sky is full of faint stars and the Milky Way. At full Moon you're left with a few hundred. Low down you're looking through up to 40 times as much air as straight up, so the stars fade and redden. Then there's the glow of the city. From [the middle of Copenhagen](https://www.druewilding.com/planetarium/#body=earth&lat=55.676&lon=12.568&t=2026-12-10T23:00:00Z&az=173&alt=29&fov=40&sel=dso:M42) you can't see the Orion Nebula at all, because of the light pollution. Go to [Møns Klint](https://www.druewilding.com/planetarium/#body=earth&lat=54.965&lon=12.535&t=2026-12-10T23:00:00Z&az=172&alt=29&fov=40&sel=dso:M42), Denmark's dark sky park, on the same night, and there it is: a misty patch in Orion's sword.

![Orion's belt and sword, with the stars named, and the Orion Nebula a soft grey glow around the Trapezium](/assets/images/a-smile-in-the-sky/orion-from-mons-klint.jpg)

<p align="center"><em>The Orion Nebula from Møns Klint</em></p>

Turn off the Atmosphere layer and you see the sky as it is from space: the Sun shining in a black sky full of stars.

### The first time i knowingly saw Saturn

All of that paid off one evening this November. About an hour after sunset in Copenhagen i saw a bright point low in the south-east, held my phone up with Point at sky on, and there was only one thing in that direction: [Saturn](https://www.druewilding.com/planetarium/#body=earth&lat=55.68&lon=12.57&t=2026-11-28T15:53:00Z&az=124&alt=22.0&fov=40&sel=planet:Saturn). It looked _golden_.

I don't think i'd ever knowingly seen Saturn before. And it worked _because_ the planetarium doesn't show every star all the time. In the twilight, with the city's lights and the haze low down, the faint stars weren't out yet, so there was nothing else it could be.

![An illustration: a phone held up against a twilight sky over dark countryside, its screen showing Saturn in the planetarium with Point at sky on, with Saturn a golden dot in the sky beside it, and trees and a farmhouse along the skyline](/assets/images/a-smile-in-the-sky/saturn-on-the-phone.jpg)

<p align="center"><em>A recreation of that evening</em></p>

## There's no such thing as "up"

This is probably the biggest thing it's taught me. On the ground, up is up and north is north. Out there they're just directions, and the Earth can be any way round.

From the Moon, speed up time and the Earth spins in the sky "upside down", or on its side. It isn't doing anything strange: that's just how it looks from where you are.

Then i added the International Space Station. You can watch it glide over from the ground, and the planetarium lists the passes you'll be able to see. Or you can press **Go there** and ride along with it, about 420 km up, going round the Earth every 93 minutes with the world turning beneath you. When i first tried it, i came in over Japan at an angle i never expected. On a map Japan always sits the same way up, but from the ISS it comes over the horizon however the orbit happens to cross it that time round.

![The curve of the Earth from the ISS: a winding river, a sea and a thin glow of air along the edge, with the night side on the left and Saturn, Neptune and Uranus labelled in the black sky](/assets/images/a-smile-in-the-sky/riding-the-iss.jpg)

<p align="center"><em>Riding the ISS over southern Russia</em></p>

Turn the view round so the Earth is _above_ you and something else clicks. You get the sense that you're falling, all the time, and just missing. That's what Newton described with a cannonball: fire it fast enough and the ground curves away beneath it as fast as it falls, so it never lands. That's an orbit.

## Going to the Moon

The Moon's card has a **Go there** button. You lift off, glide across in a few seconds and land at the spot nearest to where you were, where the Earth hangs almost straight overhead. It stays there all month, nearly four times as wide as the Moon looks from home.

I was surprised by how slowly the sky turns on the Moon. It makes sense, though: the Moon always keeps the same face towards the Earth, so it only turns once a month. That's two weeks of sunshine, then two weeks of night.

![A mostly lit Earth hanging in a black sky full of stars, with Jupiter and Mars beside it in Leo, the constellations drawn and named around them, above the flat grey edge of the Moon's surface](/assets/images/a-smile-in-the-sky/earth-from-clavius.jpg)

<p align="center"><em>The Earth from Clavius</em></p>

I was watching _2001: A Space Odyssey_ while building this, and it turned out to be the perfect companion. When they flew to Clavius, and dug up the monolith in Tycho, i was excited to learn they're real places, both marked on the planetarium's map of the Moon. Here's [the Earth from Clavius](https://www.druewilding.com/planetarium/#body=moon&lat=-58.4&lon=-14.4&home=55.68,12.57&tz=Europe/Copenhagen&t=2026-12-15T12:00:00Z&sel=earth).

## Little facts everywhere

It's easy to jump around. Every card links to the next thing, so you can go from a planet to its moons, to a crater, to a galaxy, and the back arrow takes you home again. And every card has something to know about it.

Some of them connect the light to history. Pollux's light set off 33.8 years ago, in 1993, three years after the Hubble Space Telescope was launched. (1993 being 33.8 years ago came as a bit of a shock!) The Andromeda Galaxy's light set off about 2.5 million years ago, when our ancestors were already making stone tools, but long before our own species existed.

![The planetarium with Pollux picked out in Gemini, and its card open beside it: 33.8 years of light travel time, light that left in 1993, and a note that it set off 3 years after the Hubble Space Telescope was launched](/assets/images/a-smile-in-the-sky/pollux-card.jpg)

<p align="center"><em>Pollux and its card</em></p>

A few others:

- **Betelgeuse** will one day blow up as a supernova, maybe within the next 100,000 years. It's about 500 light-years away, so i always hope it blew up around 500 years ago, and that the light is nearly here.
- **Enceladus**, one of Saturn's moons, is spraying fresh snow out of its south pole all the time.
- **Europa**, one of Jupiter's, has a salty ocean under its ice with more water than all the Earth's seas: one of the best places to look for life beyond the Earth.

## Matching a photo from Tromsø

This November i went to Tromsø for Arctic Pride. I was fascinated by the short days. It amused me that the 2pm start of the pride parade was _after sunset_!

That morning i'd gone down to Sydspissen, the south tip of Tromsøya (the island the town is on), to catch a glimpse of the Sun, which was hidden behind the mountains from the town itself. Back home i pasted the exact spot where i'd stood into the planetarium, and [there it was](https://www.druewilding.com/planetarium/#body=earth&lat=69.62703&lon=18.91433&tz=Europe/Oslo&t=2026-11-14T10:00:00Z&az=168.5&alt=0.0&fov=63.4): at 11am the Sun was only a couple of degrees up, nearly as high as it would get that day, sitting between the mountains just as i'd seen it.

![The low Sun sitting in a gap between snowy mountains across the water, its light making a path towards bare trees and frosty grass on the shore](/assets/images/a-smile-in-the-sky/sydspissen-photo.jpg)

<p align="center"><em>Sydspissen, Tromsø, at 11am on 14 November</em></p>

![The planetarium's view from Sydspissen: the Sun just above a dip in the mountains across the water, its light making a path on the sea, with the peaks named](/assets/images/a-smile-in-the-sky/sydspissen-planetarium.jpg)

<p align="center"><em>The same moment in the planetarium</em></p>

## Built in a week

I started working on the planetarium on Sunday 22 November. Over lunch my friend André asked, "What's your next project? You're always working on something!" I told him about the planetarium idea, and he said, "Let's make it this afternoon!" He started off helping me, then decided he wanted to build his own, in a totally different creative direction. By the end of the afternoon i had the first working prototype, and this post is going up a week later.

I built it with [Claude Code](https://claude.com/claude-code), and i'm still utterly gobsmacked by that. If someone had told me two years ago that i'd build a working model of the solar system in a week, i'd have laughed and said that was impossible. I brought the questions, the ideas and the testing outside in the cold, and Claude Code did the orbital maths, on top of Don Cross's [Astronomy Engine](https://github.com/cosinekitty/astronomy), which had already done a lot of the hard work.

## Try it

- Open [druewilding.com/planetarium](https://www.druewilding.com/planetarium/) on your phone and add it to your home screen. It works offline too.
- Turn on **Point at sky**, hold the phone up and tap whatever you're looking at.
- Some browsers block motion sensors by default. If the sky doesn't move with your phone, allow motion sensors in the site settings.

What would you look for first?

## What's next

So far you can stand on the Earth and the Moon. Next i want to go further: to the other planets and their moons, to jump between worlds and see how the solar system looks from each of them.

And i'm looking forward to flying to Jupiter and finding out if its moons really look the way they do in _2001: A Space Odyssey_.
