// Shared browser client for public pages and the signed-in feed/profile tools.
(() => {
    'use strict';
    const config = window.GUBITER_SUPABASE;
    if (!config || !window.supabase) return;

    let remember = false;
    try { remember = localStorage.getItem('gubiter-remember') === 'true'; } catch { /* Fall back to session storage. */ }
    const storage = {
        getItem(key) {
            try { return localStorage.getItem(key) || sessionStorage.getItem(key); }
            catch { try { return sessionStorage.getItem(key); } catch { return null; } }
        },
        setItem(key, value) {
            try { (remember ? localStorage : sessionStorage).setItem(key, value); }
            catch { try { sessionStorage.setItem(key, value); } catch { /* Auth cannot persist in this browser. */ } }
            try { (remember ? sessionStorage : localStorage).removeItem(key); } catch { /* Ignore unavailable storage. */ }
        },
        removeItem(key) {
            try { localStorage.removeItem(key); } catch { /* Ignore unavailable storage. */ }
            try { sessionStorage.removeItem(key); } catch { /* Ignore unavailable storage. */ }
        }
    };

    try {
        window.gubiterPublicClient = window.supabase.createClient(config.url, config.publishableKey, {
            auth: { storage, storageKey: 'gubiter-auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
    } catch { /* Page code will present a clear connection message. */ }
})();
