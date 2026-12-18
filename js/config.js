/* Settings you may change. Nothing in this file is secret: Firebase web keys are public by design,
   and the rules in firestore.rules are what protect the data. */
window.CROCHETTO = {
  // Paste the web config from Firebase here to switch on accounts and the contact form.
  firebase: null,
  // 'soft' = visitors can carry on after reading the note. 'strict' = they must allow Crochetto first. 'off' = no note.
  adblock: 'soft',
  // Filled by tools/build.py when you switch AdSense on.
  adsense: null
};
