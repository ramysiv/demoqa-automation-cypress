/**
 * Third-party ad / tracking hosts that DemoQA embeds. They slow the pages down,
 * inject iframes that overlap controls and are the main source of flakiness.
 */
export const AD_HOSTS = [
  '*://*.googlesyndication.com/**',
  '*://*.doubleclick.net/**',
  '*://*.google-analytics.com/**',
  '*://*.googletagmanager.com/**',
  '*://*.googleadservices.com/**',
  '*://*.adtrafficquality.google/**',
  '*://*.adplus.com/**',
  '*://*.carbonads.net/**',
  '*://*.amazon-adsystem.com/**',
  '*://pagead2.googlesyndication.com/**',
];
