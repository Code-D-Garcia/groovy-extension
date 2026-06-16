(function(key) {
    const player = window.RecordPlayer(key);

    const capture = () => {
        const [nodeTitle, nodeUser] = [
            '.songrequest-player-info-title',
            '.songrequest-player-info-requested-by'
        ].map(selector => document.querySelector(selector));

        return nodeTitle ? {
            title: nodeTitle.innerText.trim(),
            requester: nodeUser?.innerText.replace(/Requested by:\s*/i, "").trim() || "",
            platform: key
        } : null;
    };

    player.play(capture);
})("streamelements");
