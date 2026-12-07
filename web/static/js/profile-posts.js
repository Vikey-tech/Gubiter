(() => {
    'use strict';
    const client = window.gubiterPublicClient;
    const list = document.getElementById('profilePosts');
    const status = document.getElementById('profilePostsStatus');
    if (!list || !status) return;

    const dateLabel = (value) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
    };
    const load = async () => {
        if (!client) { status.textContent = 'Your posts could not connect. Refresh the page to try again.'; return; }
        const { data: auth, error: authError } = await client.auth.getUser();
        if (authError || !auth?.user) { status.textContent = 'Sign in again to see your posts.'; return; }
        const { data: profile, error: profileError } = await client.from('profiles')
            .select('is_public').eq('id', auth.user.id).maybeSingle();
        if (profileError || !profile) { status.textContent = 'Save your profile before creating posts.'; return; }
        const { data: setting } = await client.from('gubiter_settings')
            .select('public_posting_enabled').eq('id', true).maybeSingle();
        const { data: posts, error } = await client.from('posts')
            .select('id, body, visibility, created_at')
            .eq('author_id', auth.user.id).order('created_at', { ascending: false }).limit(50);
        if (error) { status.textContent = 'Your posts could not load. Refresh the page to try again.'; return; }
        list.replaceChildren();
        if (!posts?.length) { status.textContent = 'You have not written a post yet. Use the creator feed to share an update.'; return; }
        status.textContent = `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} — private posts are visible only to you.`;

        for (const post of posts) {
            const card = document.createElement('article'); card.className = 'feed-post';
            const header = document.createElement('header'); header.className = 'feed-post-header';
            const date = document.createElement('time'); date.dateTime = post.created_at; date.textContent = dateLabel(post.created_at);
            const visibility = document.createElement('span'); visibility.className = 'feed-visibility';
            visibility.textContent = post.visibility === 'public' ? 'Public' : 'Only you';
            header.append(date, visibility);
            const body = document.createElement('p'); body.className = 'feed-post-body'; body.textContent = post.body;
            const actions = document.createElement('div'); actions.className = 'profile-post-actions';
            const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'text-button';
            const canPublish = Boolean(profile.is_public && setting?.public_posting_enabled);
            toggle.textContent = post.visibility === 'public' ? 'Make private' : (!profile.is_public ? 'Make profile public to share' : canPublish ? 'Share publicly' : 'Public sharing is not enabled');
            toggle.disabled = !canPublish && post.visibility === 'private';
            const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'text-button'; remove.textContent = 'Delete post';
            const message = document.createElement('p'); message.setAttribute('role', 'status');
            actions.append(toggle, remove, message); card.append(header, body, actions); list.append(card);
            toggle.addEventListener('click', async () => {
                const next = post.visibility === 'public' ? 'private' : 'public';
                toggle.disabled = true; message.textContent = 'Updating visibility…';
                const { error: updateError } = await client.from('posts')
                    .update({ visibility: next }).eq('id', post.id).select('id').single();
                if (updateError) { message.textContent = 'Visibility could not be updated. Check your profile setting and try again.'; toggle.disabled = false; return; }
                await load();
            });
            remove.addEventListener('click', async () => {
                if (!window.confirm('Delete this post? This cannot be undone.')) return;
                remove.disabled = true; message.textContent = 'Deleting…';
                const { error: deleteError } = await client.from('posts').delete().eq('id', post.id);
                if (deleteError) { message.textContent = 'The post could not be deleted.'; remove.disabled = false; return; }
                await load();
            });
        }
    };
    load().catch(() => { status.textContent = 'Your posts could not load. Please refresh the page.'; });
})();
