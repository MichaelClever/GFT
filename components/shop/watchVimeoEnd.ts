const VIMEO_ORIGIN = "https://player.vimeo.com";

// React 19 calls the returned ref cleanup when the popup iframe is detached.
export function watchVimeoEnd(frame: HTMLIFrameElement | null, close: () => void) {
    if (!frame) return;

    function subscribe() {
        frame?.contentWindow?.postMessage(
            { method: "addEventListener", value: "ended" },
            VIMEO_ORIGIN
        );
    }

    function onMessage(event: MessageEvent) {
        if (event.origin !== VIMEO_ORIGIN || !event.source || event.source !== frame?.contentWindow) return;

        let message = event.data;
        if (typeof message === "string") {
            try {
                message = JSON.parse(message);
            } catch {
                return;
            }
        }

        if (message?.event === "ready") subscribe();
        if (message?.event === "ended") {
            cleanup();
            close();
        }
    }

    function cleanup() {
        window.removeEventListener("message", onMessage);
        frame?.removeEventListener("load", subscribe);
    }

    window.addEventListener("message", onMessage);
    frame.addEventListener("load", subscribe);
    return cleanup;
}
