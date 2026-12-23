// Cookie Consent from https://www.osano.com/cookieconsent, see also https://www.ptc-it.de/enabling-cookie-consent-with-jekyll-minimal-mistakes

// Analytics only runs after "Allow cookies". Both functions come from
// _includes/analytics-providers/google-gtag.html, which only exists in production builds.
function applyConsent(allowed) {
  if (allowed && window.loadGAonConsent) loadGAonConsent();
  if (!allowed && window.stopGA) stopGA();
}

window.cookieconsent.initialise({
  "palette": {
    "popup": {
      "background": "#edeff5",
      "text": "#838391"
    },
    "button": {
      "background": "#4b81e8"
    }
  },
  "type": "opt-in",
  "content": {
    "message": "This website uses cookies to ensure you get the best experience.",
    "dismiss": "Got it!",
    "allow": "Allow cookies",
    "link": "Learn more",
    "href": "https://olemeyer.de/datenschutz/"
  },
  onInitialise: function () {
    applyConsent(this.hasConsented());
  },
  onStatusChange: function () {
    applyConsent(this.hasConsented());
  },
  onRevokeChoice: function () {
    applyConsent(false);
  }
});
