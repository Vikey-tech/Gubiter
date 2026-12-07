(() => {
    'use strict';
    const client = window.gubiterPublicClient;
    const feedList = document.getElementById('feedList');
    const feedStatus = document.getElementById('feedStatus');
    const creatorGrid = document.getElementById('creatorGrid');
    const creatorStatus = document.getElementById('creatorStatus');
    const composerShell = document.getElementById('feedComposerShell');
    const composer = document.getElementById('feedComposer');
    const composerMessage = document.getElementById('composerMessage');
    const visibilitySelect = document.getElementById('postVisibility');
    const publicOption = visibilitySelect?.querySelector('option[value="public"]');
    const postingHelp = document.getElementById('postingHelp');
    if (!feedList || !feedStatus) return;

    const formatDate = (value) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
    };
    const creatorData = (record) => Array.isArray(record) ? record[0] : record;
    const getAvatarUrl = async (path) => {
        if (!path || !client) return null;
        const { data, error } = await client.storage.from('profile-avatars').createSignedUrl(path, 900);
        return error ? null : data.signedUrl;
    };
    const makeAvatar = async (path, label, className = 'feed-avatar') => {
        const node = document.createElement('span');
        node.className = className;
        node.setAttribute('aria-hidden', 'true');
        const url = await getAvatarUrl(path);
        if (url) {
            const image = document.createElement('img');
            image.src = url;
            image.alt = '';
            image.loading = 'lazy';
            node.append(image);
        } else {
            node.textContent = (label || 'G').trim().charAt(0).toUpperCase() || 'G';
        }
        return node;
    };

    const reportForm = (post, userId) => {
        const details = document.createElement('details');
        details.className = 'post-report';
        const summary = document.createElement('summary');
        summary.textContent = 'Report post';
        details.append(summary);
        const form = document.createElement('form');
        form.className = 'report-form';
        const label = document.createElement('label');
        label.textContent = 'Reason';
        const reason = document.createElement('select');
        reason.required = true;
        reason.setAttribute('aria-label', 'Reason for reporting');
        for (const [value, text] of [['spam', 'Spam'], ['harassment', 'Harassment'], ['hate', 'Hateful content'], ['sexual', 'Sexual content'], ['harmful', 'Harmful content'], ['other', 'Other']]) {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = text;
            reason.append(option);
        }
        label.append(reason);
        const notes = document.createElement('textarea');
        notes.maxLength = 500;
        notes.rows = 2;
        notes.placeholder = 'Add details (optional)';
        notes.setAttribute('aria-label', 'Additional report details');
        const submit = document.createElement('button');
        submit.type = 'submit';
        submit.className = 'text-button';
        submit.textContent = userId ? 'Send report' : 'Sign in to report';
        const status = document.createElement('p');
        status.setAttribute('role', 'status');
        form.append(label, notes, submit, status);
        details.append(form);
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!userId) { location.assign('/login.html'); return; }
            submit.disabled = true;
            status.textContent = 'Sending report…';
            const { error } = await client.from('post_reports').insert({
                post_id: post.id, reporter_id: userId, reason: reason.value, details: notes.value.trim()
            });
            if (error?.code === '23505') status.textContent = 'You have already reported this post.';
            else if (error) status.textContent = 'The report could not be sent. Please try again.';
            else { status.textContent = 'Report sent. Thank you for helping keep Gubiter safe.'; form.hidden = true; }
            submit.disabled = false;
        });
        return details;
    };

    const createPostCard = async (post, userId) => {
        const creator = creatorData(post.profiles);
        const card = document.createElement('article');
        card.className = 'feed-post';
        const header = document.createElement('header');
        header.className = 'feed-post-header';
        const avatar = await makeAvatar(creator?.avatar_path, creator?.display_name || creator?.username);
        const author = document.createElement('a');
        author.className = 'feed-author';
        author.href = '/@' + encodeURIComponent(creator?.username || '');
        author.textContent = creator?.display_name || creator?.username || 'Gubiter creator';
        const handle = document.createElement('span');
        handle.className = 'feed-handle';
        handle.textContent = creator?.username ? '@' + creator.username : '';
        const authorBlock = document.createElement('div');
        authorBlock.className = 'feed-author-block';
        authorBlock.append(author, handle);
        const time = document.createElement('time');
        time.dateTime = post.created_at;
        time.textContent = formatDate(post.created_at);
        header.append(avatar, authorBlock, time);
        const body = document.createElement('p');
        body.className = 'feed-post-body';
        body.textContent = post.body;
        card.append(header, body, reportForm(post, userId));
        return card;
    };

    const loadFeed = async (userId) => {
        const { data, error } = await client.from('posts')
            .select('id, author_id, body, created_at, profiles(username, display_name, avatar_path)')
            .eq('visibility', 'public')
            .order('created_at', { ascending: false })
            .limit(30);
        if (error) throw error;
        feedList.replaceChildren();
        if (!data?.length) {
            feedStatus.textContent = 'No public text posts yet. When creators choose to share, their updates will appear here.';
            return;
        }
        feedStatus.textContent = `${data.length} recent ${data.length === 1 ? 'post' : 'posts'}`;
        for (const post of data) feedList.append(await createPostCard(post, userId));
    };

    const loadCreators = async () => {
        const { data, error } = await client.from('profiles')
            .select('username, display_name, bio, avatar_path, created_at')
            .eq('is_public', true)
            .order('created_at', { ascending: false })
            .limit(12);
        if (error) throw error;
        creatorGrid.replaceChildren();
        if (!data?.length) {
            creatorStatus.textContent = 'No public creator profiles yet. Make your profile public to be one of the first.';
            return;
        }
        creatorStatus.textContent = '';
        for (const creator of data) {
            const card = document.createElement('article');
            card.className = 'creator-card';
            const avatar = await makeAvatar(creator.avatar_path, creator.display_name || creator.username, 'creator-avatar');
            const link = document.createElement('a');
            link.className = 'creator-card-link';
            link.href = '/@' + encodeURIComponent(creator.username);
            const name = document.createElement('h3');
            name.textContent = creator.display_name || creator.username;
            const handle = document.createElement('p');
            handle.textContent = '@' + creator.username;
            const bio = document.createElement('p');
            bio.textContent = creator.bio || 'A Gubiter community creator.';
            link.append(avatar, name, handle, bio);
            card.append(link);
            creatorGrid.append(card);
        }
    };

    const initComposer = async () => {
        if (!client || !composerShell || !composer) return null;
        const { data: auth, error } = await client.auth.getUser();
        if (error || !auth.user) return null;
        const user = auth.user;
        const loginLink = document.querySelector('.nav-actions .login-btn');
        const registerLink = document.querySelector('.nav-actions .register-btn');
        if (loginLink) { loginLink.href = '/profile.html'; loginLink.textContent = 'My profile'; }
        if (registerLink) {
            registerLink.href = '#'; registerLink.textContent = 'Sign out';
            registerLink.onclick = async (event) => {
                event.preventDefault();
                const { error: signOutError } = await client.auth.signOut({ scope: 'local' });
                if (!signOutError) location.reload();
                else composerMessage.textContent = 'Sign out failed. Please try again.';
            };
        }
        composerShell.hidden = false;
        const { data: profile, error: profileError } = await client.from('profiles')
            .select('username, is_public').eq('id', user.id).maybeSingle();
        if (profileError || !profile) {
            composerMessage.textContent = 'Save your profile before creating a post.';
            composer.querySelectorAll('textarea, select, button').forEach((control) => { control.disabled = true; });
            return user.id;
        }
        const { data: postingGate } = await client.from('gubiter_settings')
            .select('public_posting_enabled').eq('id', true).maybeSingle();
        publicOption.disabled = !profile.is_public || !postingGate?.public_posting_enabled;
        postingHelp.textContent = !postingGate?.public_posting_enabled
            ? 'Public publishing is not enabled yet. You can save private posts while moderation is being set up.'
            : profile.is_public
                ? 'Public posts appear on the community feed and your creator page. Private posts are visible only to you.'
                : 'Your profile is private. You can save private posts; make your profile public before sharing to the community feed.';
        return user.id;
    };

    const start = async () => {
        if (!client) {
            feedStatus.textContent = 'The community feed could not connect. Refresh the page to try again.';
            creatorStatus.textContent = 'Creator profiles could not load.';
            return;
        }
        try {
            const userId = await initComposer();
            await Promise.all([loadFeed(userId), loadCreators()]);
        } catch {
            feedStatus.textContent = 'The feed could not load. Please refresh the page.';
            creatorStatus.textContent = 'Creator profiles could not load. Please refresh the page.';
        }
    };

    composer?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!client) return;
        const body = document.getElementById('postBody').value.trim();
        if (!body || body.length > 2000) { composerMessage.textContent = 'Write a post between 1 and 2,000 characters.'; return; }
        const visibility = visibilitySelect.value;
        const { data: auth } = await client.auth.getUser();
        if (!auth?.user) { location.assign('/login.html'); return; }
        const submit = composer.querySelector('button[type="submit"]');
        submit.disabled = true;
        composerMessage.textContent = 'Publishing…';
        const { error } = await client.from('posts').insert({
            author_id: auth.user.id,
            body,
            visibility
        });
        if (error) {
            composerMessage.textContent = visibility === 'public'
                ? 'Could not publish. Check that your profile is public and try again.'
                : 'Your post could not be saved. Please try again.';
        } else {
            composer.reset();
            composerMessage.textContent = visibility === 'public' ? 'Your post is now public.' : 'Your private post is saved.';
            await start();
        }
        submit.disabled = false;
    });

    start();
})();
