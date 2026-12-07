(() => {
    'use strict';
    const client = window.gubiterPublicClient;
    const status = document.getElementById('creatorPageStatus');
    const profile = document.getElementById('creatorPublicProfile');
    const postSection = document.getElementById('creatorPostSection');
    const postGrid = document.getElementById('creatorPosts');
    const postStatus = document.getElementById('creatorPostsStatus');

    const formatDate = (value) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
    };
    const addReportControl = (card, postId) => {
        const details = document.createElement('details');
        details.className = 'post-report';
        const summary = document.createElement('summary');
        summary.textContent = 'Report post';
        details.append(summary);
        const form = document.createElement('form');
        form.className = 'report-form';
        const reason = document.createElement('select');
        reason.required = true;
        reason.setAttribute('aria-label', 'Reason for reporting');
        for (const [value, label] of [['spam', 'Spam'], ['harassment', 'Harassment'], ['hate', 'Hateful content'], ['sexual', 'Sexual content'], ['harmful', 'Harmful content'], ['other', 'Other']]) {
            const option = document.createElement('option'); option.value = value; option.textContent = label; reason.append(option);
        }
        const notes = document.createElement('textarea');
        notes.maxLength = 500; notes.rows = 2; notes.placeholder = 'Add details (optional)';
        notes.setAttribute('aria-label', 'Additional report details');
        const button = document.createElement('button'); button.type = 'submit'; button.className = 'text-button'; button.textContent = 'Send report';
        const message = document.createElement('p'); message.setAttribute('role', 'status');
        form.append(reason, notes, button, message); details.append(form); card.append(details);
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const { data: auth } = await client.auth.getUser();
            if (!auth?.user) { location.assign('/login.html'); return; }
            button.disabled = true; message.textContent = 'Sending report…';
            const { error } = await client.from('post_reports').insert({
                post_id: postId, reporter_id: auth.user.id, reason: reason.value, details: notes.value.trim()
            });
            if (error?.code === '23505') message.textContent = 'You have already reported this post.';
            else if (error) message.textContent = 'The report could not be sent. Please try again.';
            else { message.textContent = 'Report sent. Thank you for helping keep Gubiter safe.'; form.hidden = true; }
            button.disabled = false;
        });
    };
    const renderPost = (post) => {
        const card = document.createElement('article');
        card.className = 'feed-post';
        const date = document.createElement('time'); date.dateTime = post.created_at; date.textContent = formatDate(post.created_at);
        const heading = document.createElement('p'); heading.className = 'creator-post-date'; heading.append(date);
        const body = document.createElement('p'); body.className = 'feed-post-body'; body.textContent = post.body;
        card.append(heading, body);
        addReportControl(card, post.id);
        postGrid.append(card);
    };
    const start = async () => {
        if (!client) { status.textContent = 'Creator profiles could not connect. Refresh to try again.'; return; }
        const username = decodeURIComponent(location.pathname.slice(2)).toLowerCase();
        if (!/^[a-z0-9_]{3,30}$/.test(username)) { status.textContent = 'This creator profile is unavailable.'; return; }
        const { data: creator, error } = await client.from('profiles')
            .select('id, username, display_name, bio, avatar_path, is_public')
            .eq('username', username).eq('is_public', true).maybeSingle();
        if (error || !creator) { status.textContent = 'This creator profile is private or does not exist.'; return; }

        document.title = `${creator.display_name || creator.username} | Gubiter`;
        document.getElementById('creatorDisplayName').textContent = creator.display_name || creator.username;
        document.getElementById('creatorUsername').textContent = '@' + creator.username;
        document.getElementById('creatorBio').textContent = creator.bio || 'This creator has not added a bio yet.';
        if (creator.avatar_path) {
            const { data: signed, error: avatarError } = await client.storage.from('profile-avatars').createSignedUrl(creator.avatar_path, 900);
            if (!avatarError && signed?.signedUrl) {
                document.getElementById('creatorAvatarImage').src = signed.signedUrl;
                document.getElementById('creatorAvatarImage').hidden = false;
                document.getElementById('creatorAvatarPlaceholder').hidden = true;
            }
        }
        status.hidden = true; profile.hidden = false; postSection.hidden = false;
        const { data: posts, error: postsError } = await client.from('posts')
            .select('id, body, created_at')
            .eq('author_id', creator.id).eq('visibility', 'public')
            .order('created_at', { ascending: false }).limit(30);
        if (postsError) { postStatus.textContent = 'Public posts could not load. Refresh to try again.'; return; }
        if (!posts?.length) { postStatus.textContent = 'This creator has not shared any public text posts yet.'; return; }
        postStatus.textContent = `${posts.length} public ${posts.length === 1 ? 'post' : 'posts'}`;
        posts.forEach(renderPost);
    };
    start().catch(() => { status.textContent = 'This creator profile could not load. Please refresh the page.'; });
})();
