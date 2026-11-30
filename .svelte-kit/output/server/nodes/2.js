

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.Z5qavWPh.js","_app/immutable/chunks/C_WbGvlw.js","_app/immutable/chunks/D3Lr1g_O.js","_app/immutable/entry/payload.BKrkhXff.js"];
export const stylesheets = ["_app/immutable/assets/2.-hdiKNNv.css"];
export const fonts = [];
