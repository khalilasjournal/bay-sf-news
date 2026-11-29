import { profileConfig } from "./profile-config.js";

const form = document.querySelector("#reader-sign-in");
const status = document.querySelector("#reader-auth-status");
const signOut = document.querySelector("#reader-sign-out");
const email = document.querySelector("#reader-account-email");
const profile = document.querySelector("#reader-profile-form");

if (profileConfig.url && profileConfig.publishableKey) {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.101.0/+esm");
    const client = createClient(profileConfig.url, profileConfig.publishableKey, {
        auth: { flowType: "pkce" }
    });
    let user = null;
    client.auth.onAuthStateChange((_event, session) => {
        user = session?.user ?? null;
        if (form) {
            form.hidden = Boolean(user);
            signOut.hidden = !user;
            email.textContent = user?.email ?? "";
        }
        document.dispatchEvent(new CustomEvent("reader-account-profile", {
            detail: user ? String(user.user_metadata?.display_name ?? "").slice(0, 48) : null
        }));
    });
    if (form) form.hidden = false;
    if (status) status.textContent = "";
    form?.addEventListener("submit", async event => {
        event.preventDefault();
        const redirect = new URL("profile.html", location.href);
        const button = form.querySelector("button");
        button.disabled = true;
        try {
            const { error } = await client.auth.signInWithOtp({
                email: form.elements.email.value.trim(),
                options: { emailRedirectTo: redirect.href }
            });
            status.textContent = error
                ? "Could not send a sign-in link. Please try again."
                : "Check your email and open the link in this browser.";
        } catch {
            status.textContent = "Could not reach the sign-in service.";
        } finally {
            button.disabled = false;
        }
    });
    signOut?.addEventListener("click", async () => {
        const { error } = await client.auth.signOut();
        status.textContent = error ? "Sign-out failed. Please try again." : "Signed out.";
    });
    profile?.addEventListener("submit", async event => {
        if (!user) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const name = profile.querySelector("#reader-name").value.trim();
        const feedback = document.querySelector("#reader-profile-status");
        const button = profile.querySelector("button");
        button.disabled = true;
        try {
            const { error } = await client.auth.updateUser({ data: { display_name: name } });
            feedback.textContent = error ? "Could not save your account profile." : "Account profile saved.";
        } catch {
            feedback.textContent = "Could not reach the profile service.";
        } finally {
            button.disabled = false;
        }
    }, true);
}
