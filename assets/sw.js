/**
 * Fiche de lectures — offline app shell.
 * A release has one immutable cache namespace, scoped to this installation.
 * Bump RELEASE whenever a file listed in APP_FILES changes.
 */
"use strict";

const RELEASE = "v5.3.1";
const BASE = new URL(self.registration.scope);
const PREFIX = "lectures-dec26:" + BASE.pathname + ":";
const CACHE = PREFIX + RELEASE;
const INDEX = new URL("index.html", BASE).href;

const APP_FILES = [
  "index.html",
  "styles.css",
  "data.js",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "assets/hero-paris.webp"
].map(file => new URL(file, BASE).href);

const SHELL_URLS = new Set(APP_FILES);

self.addEventListener("install", event => {
  // A new release is ready only after the entire shell has been fetched.
  // No skipWaiting(): open V3/V4 clients are allowed to finish first.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_FILES.map(url => new Request(url, { cache: "reload" })));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();

    // Never delete arbitrary caches belonging to other apps on this origin.
    await Promise.all(names
      .filter(name => name.startsWith(PREFIX) && name !== CACHE)
      .map(name => caches.delete(name)));

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== BASE.origin) return;

  const isAppNavigation = request.mode === "navigate" &&
    (url.pathname === BASE.pathname || url.pathname === new URL(INDEX).pathname);

  // Other URLs and external resources must be fetched normally. In particular,
  // never return index.html for a failed script, image or PDF request.
  if (!isAppNavigation && !SHELL_URLS.has(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(isAppNavigation ? INDEX : request);
    return cached || fetch(request);
  })());
});
