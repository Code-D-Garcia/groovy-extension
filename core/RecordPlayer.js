const createRecordPlayer = (platformId, settings = { interval: 1000 }) => {
    let memory = null;

    const broadcast = (data) => chrome.runtime.sendMessage({
        type: "TRACK_CHANGE",
        origin: platformId,
        payload: data
    });

    const verify = (extractor) => {
        const data = extractor();
        if (!data) return;

        const hash = JSON.stringify(data);
        if (hash !== memory) {
            memory = hash;
            broadcast(data);
        }
    };

    return {
        play: (fn) => setInterval(() => verify(fn), settings.interval),
        sync: (fn) => verify(fn)
    };
};

window.RecordPlayer = createRecordPlayer;
