(() => {
    'use strict';
    const client = window.gubiterPublicClient;
    const status = document.getElementById('moderationStatus');
    const queue = document.getElementById('moderationQueue');
    const reportData = (value) => Array.isArray(value) ? value[0] : value;

    const renderReport = (report, moderatorId) => {
        const card = document.createElement('article'); card.className = 'moderation-card';
        const heading = document.createElement('h2'); heading.textContent = report.reason.replaceAll('_', ' ');
        const created = document.createElement('time'); created.dateTime = report.created_at;
        created.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(report.created_at));
        const details = document.createElement('p'); details.textContent = report.details || 'No additional details supplied.';
        const post = reportData(report.posts);
        const body = document.createElement('blockquote'); body.textContent = post?.body || 'The reported post has already been removed or is unavailable.';
        const actions = document.createElement('div'); actions.className = 'moderation-actions';
        const dismiss = document.createElement('button'); dismiss.type = 'button'; dismiss.className = 'text-button'; dismiss.textContent = 'Dismiss report';
        const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'auth-submit'; remove.textContent = 'Remove post'; remove.disabled = !post?.id;
        const message = document.createElement('p'); message.setAttribute('role', 'status');
        actions.append(dismiss, remove); card.append(heading, created, body, details, actions, message);

        const closeReport = async (outcome) => {
            dismiss.disabled = true; remove.disabled = true; message.textContent = 'Saving review…';
            if (outcome === 'removed' && post?.id) {
                const { error: deleteError } = await client.from('posts').delete().eq('id', post.id);
                if (deleteError) { message.textContent = 'The post could not be removed.'; dismiss.disabled = false; remove.disabled = false; return; }
            }
            const { error } = await client.from('post_reports').update({
                status: outcome, reviewed_by: moderatorId, reviewed_at: new Date().toISOString()
            }).eq('id', report.id);
            if (error) { message.textContent = 'The post was handled, but the report status could not be saved. Refresh and review it again.'; return; }
            card.remove();
            if (!queue.children.length) status.textContent = 'The report queue is clear.';
        };
        dismiss.addEventListener('click', () => closeReport('dismissed'));
        remove.addEventListener('click', () => {
            if (window.confirm('Remove this post from Gubiter? This cannot be undone.')) closeReport('removed');
        });
        return card;
    };

    const start = async () => {
        if (!client) { status.textContent = 'Moderation could not connect. Refresh to try again.'; return; }
        const { data: auth, error: authError } = await client.auth.getUser();
        if (authError || !auth?.user) { status.textContent = 'Sign in to access moderation.'; return; }
        const { data: moderator, error: moderatorError } = await client.from('gubiter_moderators')
            .select('user_id').eq('user_id', auth.user.id).maybeSingle();
        if (moderatorError || !moderator) { status.textContent = 'Moderator access has not been assigned to this account.'; return; }
        const { data: reports, error } = await client.from('post_reports')
            .select('id, post_id, reporter_id, reason, details, created_at, status, posts(id, body, author_id)')
            .eq('status', 'open').order('created_at', { ascending: true }).limit(100);
        if (error) { status.textContent = 'The report queue could not load. Refresh to try again.'; return; }
        queue.replaceChildren();
        if (!reports?.length) { status.textContent = 'The report queue is clear.'; return; }
        status.textContent = `${reports.length} open ${reports.length === 1 ? 'report' : 'reports'}`;
        reports.forEach((report) => queue.append(renderReport(report, auth.user.id)));
    };
    start().catch(() => { status.textContent = 'Moderation could not load. Please refresh the page.'; });
})();
