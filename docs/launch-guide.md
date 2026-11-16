# Launch guide

Everything here happens in your own accounts, so you do the clicks. Claude can prepare code and settings, but never
signs up, pays, deploys or changes DNS for you. Work through the steps in order. Each one says what to send back.

**Right now the code lives only on your PC**, by your choice: the git history is in the project folder and there
is no GitHub copy. Nothing below is needed until you decide to publish the site. Vercel Web Analytics is already
built in (it stays off until the site runs on Vercel).

**Before the site goes public:** the 🔴 content items in `CONTENT_CHECKLIST.md` (real email, WhatsApp, partner
copy, project details) should be done. You can set up hosting now, but wait to point your domain at it until the
content is ready (step 4), or keep the site behind a login until then (step 2, last point).

---

## 1. Put the code on GitHub, privately (5 minutes)

Vercel builds the site from a GitHub repository, so this comes first.

1. On https://github.com/new create a **private**, empty repository (no README, .gitignore or licence), e.g.
   `vscodeslabs-website`.
2. In a terminal in the project folder, connect and upload (or ask Claude to do it):

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/vscodeslabs-website.git
   ```

   ```bash
   git push -u origin main
   ```

3. Optional: give Vedant access under the repository's *Settings → Collaborators → Add people*.

## 2. Vercel: create the project (about 10 minutes)

1. Go to https://vercel.com/signup and sign up **with GitHub** (the ShantanuKyada account).
2. Choose the **Pro** plan (a free trial is offered). The free Hobby plan's terms only allow personal,
   non-commercial use, and a business website is commercial. One developer seat is enough; Vedant can be added
   later.
3. *Add New → Project → Import Git Repository*. When asked, let Vercel's GitHub app access
   **only** the `vscodeslabs-website` repository.
4. Vercel detects Next.js automatically. Leave the build settings as they are.
5. Before clicking *Deploy*, open **Environment Variables** and add:

   | Name | Value | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | Your real domain, `https://`, no trailing slash |

   The email variables come in step 5. You can add or change variables later under *Settings → Environment
   Variables*, but **redeploy afterwards** (*Deployments → ⋯ → Redeploy*): the site only reads them while it builds.
6. Click **Deploy**. After a minute or two you get an address like `vscodeslabs-website.vercel.app`.
7. *Optional, until your content is ready:* *Settings → Deployment Protection* lets you require a Vercel login for
   visitors, so only you two can see the site. Turn it off when you launch.

**Send back:** the `.vercel.app` address, or the error message if the build fails.

## 3. Switch on analytics (1 minute)

In the Vercel project: **Analytics → Enable**, then redeploy. Visits show up in the same tab after people start
visiting. It uses no cookies, so the site doesn't need a cookie banner.

## 4. Connect your domain (10 minutes, then up to a few hours to take effect)

1. Vercel project → *Settings → Domains* → add `yourdomain.com`, then `www.yourdomain.com`. Let Vercel redirect one to
   the other (it suggests this).
2. Vercel shows the DNS records to create, usually an **A** record for `yourdomain.com` and a **CNAME** record for
   `www`. Copy the exact values Vercel shows; they can differ per project.
3. At your registrar (GoDaddy, Hostinger, Namecheap…), open the domain's DNS settings and add or edit only those
   records. **Don't delete existing MX or TXT records**: they run your email.
4. Wait until Vercel shows the domain as *Valid*. HTTPS is set up automatically.
5. Make sure `NEXT_PUBLIC_SITE_URL` (step 2) is exactly this domain, and redeploy.

**Send back:** the domain name and registrar, so the site settings and docs can be updated.

## 5. Contact form email with Resend (15 minutes)

Without this, the live contact form shows "please email us directly" instead of sending.

1. Sign up at https://resend.com. The free plan (3,000 emails a month, 100 a day) is plenty for a contact form.
2. *Domains → Add Domain* → your domain. Resend shows a few DNS records (for sending and signing mail). Add them at
   your registrar exactly as shown. They sit alongside your existing email records, so **don't remove any existing
   records**. Click *Verify* once they're in (this can take a while).
3. *API Keys → Create API Key* with **Sending access** only, limited to your domain. Copy it once; Resend won't show
   it again. Don't paste it into chat, email or the code.
4. In Vercel, add these environment variables, then redeploy:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the key from step 3 (paste it straight into Vercel) |
   | `CONTACT_TO_EMAIL` | where enquiries should arrive, e.g. both your inboxes, comma-separated |
   | `CONTACT_FROM_EMAIL` | `VSCodesLabs website <website@yourdomain.com>` (must be on the verified domain) |

5. Send yourself a test message from the live `/contact` page.

**Send back:** whether the test email arrived (no keys, please).

## 6. Google Search Console (after launch, 10 minutes)

Do this once the real content is live.

1. https://search.google.com/search-console → *Add property → Domain* → your domain.
2. Google gives you a **TXT** record. Add it at your registrar (again, keep the existing records) and click *Verify*.
3. *Sitemaps* → enter `sitemap.xml` → *Submit*.

---

## If something goes wrong

- **Build fails on Vercel:** copy the last lines of the build log (from *Deployments → the failed deployment*) and
  send them over.
- **Domain shows "Invalid configuration":** DNS changes can take a few hours. Check that the record values match
  exactly what Vercel shows, and that there's no older A record for the same name.
- **Form says "please email us directly":** `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, or you didn't redeploy
  after adding them.
- **Form errors after sending:** the domain isn't verified in Resend yet, or `CONTACT_FROM_EMAIL` isn't on that
  domain. Vercel's *Logs* tab shows the reason (look for `[contact]`).
