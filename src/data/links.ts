// Centralized external links. Keep booking CTAs pointed at the same Cal.eu event.

export const links = {
  // ─── YouTube ────────────────────────────────────────────────
  youtube: {
    channel: 'https://youtube.com/@chrisjasonmcqueen',
    subscribe: 'https://youtube.com/@chrisjasonmcqueen?sub_confirmation=1',
    videos: 'https://youtube.com/@chrisjasonmcqueen/videos',
  },

  // ─── Cal.com booking links ──────────────────────────────────
  cal: {
    // Free 30-minute coaching offer. Set the event duration to 30 minutes in Cal.eu too.
    intro: 'https://cal.eu/chris-jason-mcqueen/free-intro-call',
    mentorship: 'https://cal.eu/chris-jason-mcqueen/faith-mentoring', // paid 60-min ($120 via Stripe)
  },

  // ─── Stripe Payment Links ───────────────────────────────────
  // Replace with the real https://buy.stripe.com/xxxxx once created.
  stripe: {
    presets: 'https://buy.stripe.com/test_demo_presets_39',
    wallpapers: 'https://buy.stripe.com/3cI7sL2W3bQada97A68N200',
  },

  // ─── Newsletter (Buttondown) ────────────────────────────────
  buttondown: {
    // Replace `chrisjasonmcqueen` with your Buttondown username
    embedAction: 'https://buttondown.email/api/emails/embed-subscribe/chrisjasonmcqueen',
  },

  // ─── Email ──────────────────────────────────────────────────
  email: 'chrisjasonmcqueen@icloud.com',
} as const;
