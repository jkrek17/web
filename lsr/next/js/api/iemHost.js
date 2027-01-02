// ============================================================================
// IEM HOST - where the Iowa Environmental Mesonet services are fetched from
// ============================================================================
//
// Since January 2027 mesonet.agron.iastate.edu answers every request with a
// 301 redirect to iem.weather.im. The redirect carries no
// Access-Control-Allow-Origin header, so browsers block it and the page gets
// nothing (net::ERR_FAILED). iem.weather.im serves the same services with CORS
// open, so the page goes there directly. Change this one line if IEM moves
// again; both hosts stay allowed in requestManager.js and the page CSPs.

export const IEM_BASE = 'https://iem.weather.im';
