# Spur Home, before the trial starts

A redesign of the first screen a new brand sees in Spur after signing up. Made for Spur's Product Designer assignment by Ishaan Juyal. Not an official Spur product.

**Live page:** https://strix18.github.io/spur-home-redesign/

Compare [today's Home](https://strix18.github.io/spur-home-redesign/#today) with the [new one](https://strix18.github.io/spur-home-redesign/#before).

## The problem

I signed up with my own rental site, easeyourlease.in, trained an agent, and skipped connecting a channel. Home then gave me several ways to connect, and they didn't agree. Checked on 28 December 2026:

| On Home | What happened |
|---|---|
| Banner: Connect a channel | Works. Opens a channel picker and says the 14-day trial starts when you connect |
| Blue card: Connect WhatsApp | Dead end. The button on the next page is disabled, and the page says "Upgrade to a paid plan to connect channels" |
| Red card: Choose a plan | Links to billing before the free trial has been used |
| Channels: Manage | "We couldn't find that page". On the new Home each channel shows its state, its week and its own fix (see "a busy week", which uses made-up numbers) |
| Resources: Team and Invite | Both open the same Users page. It says "1 seat left on your plan", while Home says "Unlimited on your plan" |

So the smallest button works, and the most prominent WhatsApp button tells a new brand to pay. Below that, the page shows zeros, and the agent they just trained isn't there.

## What I changed

1. **One way to connect.** The channel picker is now on Home, with what each channel needs before you start.
2. **The trial is explained at the button.** "This starts your 14-day free trial. No card needed." Plans are a quiet link until the trial begins.
3. **The agent is on the page.** People can test it, and rename it, before connecting anything.
4. **No empty results.** Results appear after the first conversation. Until then, one line says so.
5. **Cancelling is safe.** If someone closes the login, Home says nothing was connected and the trial hasn't started.

6. **Resources is now Your team.** It shows who answers chats, how many seats are used, and an invite form, so nobody has to leave Home to add a person.

After connecting, Home asks for one real message, then shows the first conversation.

## What I would not change yet

The side menu. It looks long for a brand that hasn't connected anything, but I would want to see which items new brands open before hiding any.

## Run it

```
npm install
npm run dev
```

The dark bar at the top switches between today's Home and the three stages of the new one. It isn't part of the design.

## Limits

- Nothing connects to Spur, WhatsApp or any real account.
- The agent's four answers are written by hand from easeyourlease.in. Any other question gets a note saying so.
- Today's Home is a rebuild for comparison. It leaves out What's new and the results chart.
- The two seats come from the Users page. I don't know why Home says unlimited, so Spur should confirm which is right.
- Setup notes for WhatsApp and Instagram come from Spur's own pages. The notes for Live chat and Messenger are my assumptions.
- Home has not been tested with other new users.

Built in React and TypeScript with the help of Claude Code. Font: Geist (SIL Open Font License). Icons: Lucide and Simple Icons.
