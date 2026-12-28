// Keep this file name neutral: ad blockers drop scripts named after tracking or Google tags.
const HOST = "algonetwork.id";
const CONTAINER = "GTM-5DJKGZ8C";
const EEA_GB_CH = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

if (window.location.hostname === HOST) {
  const layer = ((window as Window & { dataLayer?: unknown[] }).dataLayer ??= []);
  // Google reads consent commands only from a real arguments object, not from an array.
  const consent = function (..._command: unknown[]) {
    layer.push(arguments);
  };
  const denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  consent("consent", "default", { ...denied, analytics_storage: "granted" });
  consent("consent", "default", { ...denied, analytics_storage: "denied", region: EEA_GB_CH });
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER}`;
  document.head.append(script);
}
