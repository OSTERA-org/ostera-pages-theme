// Copyright 2026 OSTERA
//
// Visitor statistics for the OSTERA sites, using GoatCounter
// (https://ostera.goatcounter.com/). GoatCounter sets no cookies on these
// sites and does not store IP addresses.
//
// 1. Pages. Each page view is counted under its host name and path, such as
//    pub.ostera.org/jcs/, because every OSTERA site shares one GoatCounter
//    account. A page that only sends the reader on to another page, such as
//    the address of a work item, is not counted.
//
// 2. Downloads. Each click on a link to a file on an OSTERA site, such as a
//    PDF, is counted as an event named "download" and the file's address.
//    A file that is opened without a click on one of these sites, such as
//    from an email or a search engine, cannot be counted.
//
// Only pages on ostera.org and its subdomains are counted, so a local copy of
// a site, or a site that uses a copy of this theme, sends nothing.
//
// The GoatCounter script is pinned to one version, and the browser refuses to
// run it if its contents do not match the integrity value. To change the
// version, take both values from
// https://www.goatcounter.com/help/countjs-versions
(function () {
  "use strict";

  var endpoint = "https://ostera.goatcounter.com/count";
  var script = "https://gc.zgo.at/count.v5.js";
  var integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";

  var hosts = /(^|\.)ostera\.org$/;
  var files = /\.(pdf|docx?|odt|md|tex|txt|zip)$/i;

  if (!hosts.test(location.hostname)) { return; }
  if (document.querySelector('meta[http-equiv="refresh"]')) { return; }

  window.goatcounter = {
    path: function (path) { return location.hostname + path; }
  };

  var s = document.createElement("script");
  s.async = true;
  s.src = script;
  s.integrity = integrity;
  s.crossOrigin = "anonymous";
  s.setAttribute("data-goatcounter", endpoint);
  document.head.appendChild(s);

  function countDownload(event) {
    // A middle click (button 1) opens the file too. A right click does not.
    if (event.button > 1 || !window.goatcounter.count) { return; }
    var a = event.target.closest ? event.target.closest("a[href]") : null;
    if (!a || !hosts.test(a.hostname) || !files.test(a.pathname)) { return; }
    window.goatcounter.count({
      event: true,
      path: "download " + a.hostname + a.pathname,
      title: a.pathname.split("/").pop()
    });
  }

  document.addEventListener("click", countDownload);
  document.addEventListener("auxclick", countDownload);
}());
