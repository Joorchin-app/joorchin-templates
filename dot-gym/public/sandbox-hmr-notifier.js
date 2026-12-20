export function updatePaths(event) {
    if (!Array.isArray(event?.updates)) return [];
    return [...new Set(event.updates.flatMap((update) => [update?.path, update?.acceptedPath]).filter(Boolean))];
}

if (import.meta.hot) {
    import.meta.hot.on("vite:beforeUpdate", (event) => {
        window.parent?.postMessage({ type: "sandbox:beforeUpdate", payload: { paths: updatePaths(event) } }, "*");
    });
    import.meta.hot.on("vite:afterUpdate", (event) => {
        window.parent?.postMessage({ type: "sandbox:afterUpdate", payload: { paths: updatePaths(event) } }, "*");
    });
}
export {};
//# sourceMappingURL=sandbox-hmr-notifier.js.map
