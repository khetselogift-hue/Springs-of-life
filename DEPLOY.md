# Deploying the Springs of Life website to Cloudflare

This project is already set up to build for Cloudflare Workers (the Lovable
build config targets Cloudflare, and `.gitignore` already ignores `.output/`,
`.wrangler/` and `.dev.vars`). So no config files need to be added — you build,
then deploy the build output.

> **Status: untested.** These steps were written without being able to run a
> build (no internet in the environment where they were prepared). Follow them
> in order and stop at the checkpoint in step 3 if the file isn't where it
> should be.

## What you need (once)

1. A free account at https://dash.cloudflare.com/sign-up
2. **Node.js** (current LTS version) from https://nodejs.org
3. The project unzipped on your laptop and opened in VS Code

## Steps

### 1. Install and test locally

Open the VS Code terminal in the project folder:

```sh
npm i
npm run dev
```

Open the address it prints and click through every page. Stop it with Ctrl+C.

### 2. Build

```sh
npm run build
```

This creates a `.output` folder. If the build fails, copy the error and send it
to whoever is helping you (or paste it into Claude) — don't skip ahead.

### 3. Checkpoint: find the generated Cloudflare config

After the build, look for this file:

```
.output/server/wrangler.json
```

- **It exists** → continue to step 4.
- **It doesn't exist** → stop and look inside `.output/` for a file called
  `wrangler.json` or `wrangler.jsonc` and note where it is. Use that path in
  step 4 instead. If there is none, ask for help before continuing.

### 4. Log in and deploy

```sh
npx wrangler login
npx wrangler deploy --config .output/server/wrangler.json
```

`wrangler login` opens a browser window — approve it. When the deploy finishes
it prints a link ending in `.workers.dev`. Open it: that is your live website.

### 5. Updating the site later

Every time you change something:

```sh
npm run build
npx wrangler deploy --config .output/server/wrangler.json
```

## Using the church's own domain name (later)

You can keep using the `.workers.dev` link while testing. To use your own domain
(for example `springsoflifeministries.org`):

1. **Before anything else, write down or screenshot ALL existing DNS records**
   at the current domain registrar — especially any `MX` records. Those make
   email work. If you move the domain to Cloudflare without copying them,
   church email can stop working.
2. In the Cloudflare dashboard choose *Add a domain* and follow the steps
   (you will change the nameservers at your registrar). Check that the MX
   records were carried over.
3. In the dashboard open your Worker → *Settings* → *Domains & Routes* →
   add the custom domain.

## Secrets (for the MoMo API later)

Never put API keys in the code or in GitHub. When the time comes, store them as
Cloudflare secrets:

```sh
npx wrangler secret put MOMO_SUBSCRIPTION_KEY
```

and read them in server code. Local testing values go in a `.dev.vars` file,
which is already ignored by git.

## Forms

The Pledge, Contact, Prayer Request and Event RSVP forms do not send anything
yet — they only show a "thank you" message. They need to be connected (for
example to a form service that emails the church office) before the site goes
live.

## Before going live checklist

- [ ] Real MoMo number and bank details on the Giving page
- [ ] Real phone numbers and emails in `src/lib/church-data.ts`
- [ ] Forms connected so messages reach the church office
- [ ] Every page checked on a phone
