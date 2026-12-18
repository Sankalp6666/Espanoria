/**
 * Codes that Google Search Console and Bing Webmaster Tools give you to prove
 * that you own the site. They are printed in the HTML of every page, so they
 * are public, not secrets.
 *
 * If the settings GOOGLE_SITE_VERIFICATION or BING_SITE_VERIFICATION exist on
 * the host, they win over the codes written here. Leave a code as "" until you
 * have one. Each Google account gets its own code, so if Search Console is
 * moved to a different account, replace the Google code with the new one.
 */
export const searchEngineCodes = {
  google: "YeAYdQhPoPLUCtYL2wCXjwCeITBL62CDlUq3uXo_Zu0",
  bing: "",
} as const;
