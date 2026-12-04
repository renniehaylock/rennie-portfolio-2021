---
title: "Software isn't dead"
date: 2026-11-05
description: People saying software, SaaS and bootstrapping are dead lack imagination.
color: "#F8E71C"
---

People saying software, SaaS and bootstrapping are dead lack imagination.

The argument is that the models are good enough now. Agents will spin up whatever app you need on the fly, so why would anyone pay for software, or build it on their own dime?

It drives me nuts, because I think it's backwards. I've never seen bigger opportunities for small, focused software companies than the ones in front of us right now.

## What died

What software is changed completely in the last year. When people say software is dead, they're picturing the old version: a CRUD app, a database with forms on top, simple user interactions. That version probably is dead. But a new generation of software showed up and there's far more room to customize it for a vertical or a niche than there ever was with the old stuff.

Think about everything that sits around the model in a vertical product. You could call some of it the harness, but it's also the UI and the whole experience. How do you ask the user questions? Is it an interview, and if so, what kind? What language do you use? Is it visual, voice, or a mix?

How do you pull out the information you need, and how do you show it back so people can preview and check it in the format their industry already knows? And once the agent hands something back, how do people work with it? Is it a canvas, a document they mark up, a table, a form? Can they edit and tweak it right there alongside the agent, or do they have to describe every change in a chat box? Each of those is a product decision, and the answer for a sign shop is different from the answer for a micro school/daycare.

Which puts you right back at why vertical software existed in the first place. A tool built for your specific needs beats a general purpose one. Sure, an LLM can generate a dynamic UI on the fly, but if people run their business on your tool, it has to work every time and keep working in situations nobody predicted. That's what vertical AI software is for.

Integrations are part of this too. "Claude has plugins" doesn't answer the hard questions. How do you read data from each source, and do you clean and transform it into a shared schema? What hat is each of your agents wearing when it touches that data, and how do you present the result in a way your vertical actually likes? A lot of the product lives in that layer.

## The labs are proving my point

Look at what Anthropic and OpenAI ship. Claude Code on desktop and Codex in its app are each made for one job, and sure, a general purpose agent does a lot of the heavy lifting underneath. What makes them usable is everything around it: the diff viewer, seeing your files and editing them in the same window as the agent, the way it asks you for information and shows you what it did. That tooling had to be built, and dedicated teams inside those companies built it.

Anthropic is really several product companies in one. There's a Claude Code team and a Claude Design team, and a lot of it gets bundled into the main app. I feel it most with Claude Design. It's okay for exploration, but it's a long way from a great end-state design tool, and I keep wishing for a dedicated design product with the same capabilities that's built entirely around design work. Same with the coding agents, they are wodnerful products, but far from end-stage; wondering which code review skill or workflow to use from 100s of options is not my definition of 'smooth'. I think they'll get there. Until then, that gap is room for someone else.

They build these because each one is a multi-billion-dollar opportunity. Nobody at Anthropic or OpenAI is going to spend marketing, sales and operations dollars launching the Claude for churches, or for micro schools, or for commercial printers. Every dedicated tool they do ship is a new product, which to me is validation that software isn't dead. I think we're about to see a renaissance in software for the companies willing to think ahead about what it could be.

## There's never been more opportunities

There's the software that already exists. A lot of markets looked taken, owned by big companies or PE roll-ups that bought up everyone else. But every piece of software is going to become AI-native, and most incumbents will be slow to get there. If you're small and nimble and willing to use these tools, you can build the next version of what they sell.

Look at the software kindergartens, daycares and micro schools are stuck with. If you run a commercial printer in the US, odds are your software comes from one private-equity-owned company built on years of buying up its competitors. Most of the big names in the space now sit under the same roof, and the people using them every day will tell you how clunky they are. Sign shops are the same story: a customer's request has to become a designed proof, a sign-off, a quote, a job and an invoice, and somebody could build that whole flow really well.

Then there's latent demand. Some markets used to be too small even for a bootstrapper. If software took a year or two to build, a niche with a few thousand customers didn't pencil out. Now that building is this cheap, a lot of them suddenly do.

And there are problems that never used software at all, because software couldn't do the job. That's probably the biggest opportunity, and the hardest to see. Software can hold a conversation now, and it can make things, so whole kinds of work that used to be done by hand, or not at all, are suddenly in play.

## Most of the time goes into exploring

The other half of the argument is that if anyone can build an app in a weekend, nothing you build is worth much. That assumes the only thing these tools changed is how fast you can build, and I think that's the least interesting part of it.

Speed is the obvious win. You build faster and sell faster, and the marketing assets and messaging come together faster too. The bigger win is that you pick better, because you get to explore so much more.

We've spent the last 6 to 8 months building something completely new at Huntr, something that would have taken us 5 to 10 years before these tools. I'd say 80 to 90% of that time wasn't spent building at all. It went into exploring.

We sent agents to act like our customers and critique the experiences we came up with. We had agents brainstorm user experiences, ways to solve problems, ways to ask questions, ways to tailor resumes. Then we'd look at five explorations, pick the one or two we really liked, polish those, and commit to one.

It used to be that you got to explore one or two ideas, and you couldn't really play with them. Your designer mocked them up, you clicked around a crappy demo, and you hoped to God your taste was good enough to get the right feel from it. The space you can explore now is so much bigger, and we can't wait to share what came out of it.

## You still have to be there

None of this is one-shot. These tools are incredible, and we've been working with them for a long time, but you still have to be there to shape the final thing.

A normal session sounds like: "This looks terrible, do xyz" "This looks great, keep going that way." "Reduce the padding at the top, it looks awkward." "The colors here are off." "Show me five more explorations." Twenty-five minutes later there are five in front of you, and number 3 and number 5 look great. So you ask for two variations of those with the things you spotted fixed. Then you ask how it fits the data model you had before, and for an updated architecture spec for the new app. And on and on.

## Putting it together: menus

The idea I keep coming back to is menus. I've thought about it long enough to know how I'd build it, and it's a good test of everything so far: how the product asks questions and shows results, and how much exploring it takes to get right.

Go Google menu design generation and look at the crap that's out there. With the design chops models have today, there's a huge opportunity to build design tools for specific categories, and menus are a great example.

Picture a taco shop or a food truck owner. They're not designers, and they don't spend their days in Claude learning the tricks. They type in the name of their restaurant, and the product goes and finds everything about it online. Then it interviews them the way a good designer would, turns the answers into a design brief, and shows them a wide range of directions. Each choice they make narrows things down toward the look and feel they want.

That's a designer's job, and you can build software that does it today. Each step is one of those harness questions from earlier, answered for a taco shop.

Hook it into their POS and every item and price on the menu comes straight from where they already manage them. Change a price or swap a dish, and the menu updates itself.

From there you have a foothold in a market no lab is going to chase. The same data can power their website. You can sync with local printers so a fresh menu gets printed whenever something changes, without the owner doing anything. You start with a few dozen customers, maybe a few hundred, and before long you're building a platform, if you have the ambition for it.

Every one of those steps takes time and polish, and once it's built, you still have to go out and sell it.

## Now go sell it

Sure, you can vibe code an alternative in a weekend. Now go sell it. The more niche the market, the less your buyers are scrolling X looking for new tools. Get on Zoom calls with old-school, family-run shops and earn their trust. Most people won't do that part, and that's why these markets are still open.

**Put it all together** and picture concentric circles. The outer one is everyone who could build software with these tools. Inside it are the people who'd pick the same niche out of everything that's open now, and inside that, the ones who can actually do product, engineering and sales. Fewer still have the taste. And in the middle are the ones willing to spend months building, marketing and selling the thing. Out of thousands of people, maybe 1 or 2 land there, and that's a huge maybe. Once you stack all of that, the worry that anyone can take your idea and run with it looks a little ridiculous.

## A small proof: Toqui

Here's a mini version of all this. For the World Cup I built Toqui, a soccer prediction pool app, in about a month, entirely with Claude Code. A lot of that month went into figuring out the branding and growth. I made the launch video with Claude too, and the video alone took about four days of scriptwriting and polish. None of it was one-shot, and you don't stand out from the crowd by one-shotting things.

It's not a good business. The World Cup happens once every four years, and there were about 50 alternatives. I still found a way in within four weeks: about 28,000 users from $500 of ads plus organic search, and roughly $12,000 in revenue from selling big group licenses in Mexico, which was the market I was going after.

![Stripe dashboard showing Toqui's gross volume of $11,677 between April 15 and July 3](/posts/software-isnt-dead/toqui-revenue.png)

The organic search part took weeks of work too. I built an SEO presence from scratch that brought in about 34,000 clicks and 270,000 impressions from Google in under two months. Without LLMs doing the research, digging up content ideas and exploring different ways to write it, that would have taken me months, maybe years.

![Google Search Console for Toqui: 34.2K total clicks, 270K impressions, 12.7% average CTR and an average position of 6.9, with traffic peaking in mid-June](/posts/software-isnt-dead/toqui-search-console.jpg)

My family used it, all my friends used it, and during the final it had about 10,000 concurrent users. It held up beautifully.

Now imagine putting that same time and care into something that's actually a good business. That's what I'm doing with Huntr, and I have a bunch of other ideas I want to explore down the road.

## Be specific about what's dead

So when you say software is dead, be specific. If you mean old-school, big software selling CRUD to massive enterprises, probably, at least the companies that aren't updating their systems.

If you mean bootstrapping, it depends on what you're building. Basic CRUD, maybe. But a bootstrapped founder can now build incredible things with LLMs that used to require raising capital, and you don't need to raise anymore.

You can go faster without caring much about quality, and some people will. Or you can care about the craft and go deeper on quality while still moving faster than ever.

What I won't accept is the claim that the models are already good enough to give anyone the highest quality and the highest speed at the same time. If you believe that, you don't understand what software is. Software is understanding your customer, exploring, designing, polish and taste.

I don't know where the big CRMs, Adobe or Figma end up. I'm extremely bullish on a new generation of software, though, and on the companies willing to make that jump.

---

*Originally published on [X](https://x.com/RennieHaylock/status/2118398399087300742).*
