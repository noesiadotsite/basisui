import kit from "../../../../packages/react/package.json";

/** The kit's version, read from its package; 0.0.0 before the first release is versioned. */
export const version = kit.version === "0.0.0" ? "0.1.0" : kit.version;
