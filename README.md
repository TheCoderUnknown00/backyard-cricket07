# Backyard Cricket 07

Play Cricket 07 in Chrome on your own site. Start a Solo game or invite a friend to a private two-player match.

## How to play

[Set up your Vercel site](#set-up-your-site-on-vercel) to play Solo, host a match, or join through Connect Backyards. If a friend invites you to Shared Backyard, open their invite link to join on their site.

### Download the game

Open your site's **Production URL** in Chrome, enter your passphrase, and select **Unlock Backyard**. Select **Download Game** and wait for the installation to finish. The game stays installed in that browser profile for that site.

### Solo

Select **Solo** in the launcher, then **Play Now** in the game.

### Shared Backyard

1. From your site, open **Multiplayer → Shared Backyard → Create Match**.
2. Send your friend the invite link. They can also open your site, select **Join a Friend’s Match**, and enter the joining code. Keep your owner passphrase private.
3. If your friend needs the game, they can select **Download Game** in the lobby. Once you both select **Ready to Play**, the host selects **Start Match**.

### Connect Backyards

1. Both players open and unlock their own Backyard Cricket 07 sites.
2. The host selects **Multiplayer → Connect Backyards → Create Match** and shares the Smart Room Code.
3. The other player selects **Multiplayer → Connect Backyards → Join Match** on their own site and pastes the code.
4. Both players select **Ready to Play**, then the host selects **Start Match**.

## Set up your site on Vercel

### 1. Fork and import the repository

1. On GitHub, select **Fork** to create a copy under your own account. [Fork Backyard Cricket 07](https://github.com/VedantBarhate/backyard-cricket07/fork)
2. On Vercel, select **Add New → Project** and import your fork. Keep the root directory at `./`. If Vercel asks for a framework preset, select **Other**. [Import a Git repository](https://vercel.com/docs/git)

### 2. Add your passphrase and Turnix token

Open the Turnix dashboard, create a project, then go to **API Tokens → Create new API Token**. Copy the token when it appears. Turnix helps players connect when their networks need a relay. [Turnix quickstart](https://turnix.io/docs/getting-started/quickstart)

On the Vercel project setup screen, open **Environment Variables** and add both values for **Production**.

| Name | Value |
| --- | --- |
| `BACKYARD_OWNER_PASSPHRASE` | A private passphrase of at least 12 characters. Use it to unlock your site. |
| `TURNIX_API_TOKEN` | The API token you copied from Turnix. |

Click **Deploy** to create your Vercel project.

### 3. Connect Upstash Redis

1. In Vercel, open **Integrations** and find **Upstash for Redis** in the Marketplace.
2. Select an existing Redis database or create one. Open the database and select **Connect Project**.
3. Choose the Vercel project you just created from your Cricket fork. Include **Production** and keep the default environment variable names. Vercel fills in the Redis settings for you. [Upstash for Redis](https://vercel.com/marketplace/upstash/upstash-kv) · [Connection guide](https://upstash.com/docs/redis/howto/vercelintegration)

### 4. Redeploy and play

1. In your Vercel project, check **Enable access to System Environment Variables** under **Settings → Environment Variables**. Under **Settings → Security**, keep **Secure Backend Access with OIDC Federation** enabled so **Download Game** works. [Vercel system settings](https://vercel.com/docs/environment-variables/system-environment-variables#enable-system-environment-variables) · [Vercel security settings](https://vercel.com/docs/project-configuration/security-settings#secure-backend-access-with-oidc-federation)
2. Open **Deployments**, find the latest **Production** deployment, and select **⋯ → Redeploy**. When it says **Ready**, open the project's Production URL and [start playing](#how-to-play). [Vercel redeploy guide](https://vercel.com/docs/deployments/managing-deployments#redeploy-a-project)

## Credits

Backyard Cricket 07 is maintained by Vedant Barhate and uses Backyard Connect for multiplayer. It is based on Dhaiwat Pandya’s browser port, whose source is MIT-licensed. Cricket 07 is © Electronic Arts. This is an unofficial project. [Backyard Connect](https://github.com/VedantBarhate/backyard-connect) · [Backyard Football](https://github.com/VedantBarhate/backyard-football) · [Upstream browser port](https://github.com/Dhaiwat10/cricket07-browser) · [Project notes](cricket_context.md)

## License

The Backyard Cricket 07 app source is available under the MIT License. The original Cricket 07 game files and game-derived runtime require separate permission to distribute. [MIT License](LICENSE) · [Upstream MIT notice](web/LICENSE.upstream) · [Bundled package notices](web/THIRD_PARTY_NOTICES.txt) · [Inter font license](web/inter-LICENSE.txt)
