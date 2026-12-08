const isStatic = process.env.STATIC === "1";
const basePath = isStatic ? process.env.NEXT_PUBLIC_BASE_PATH || "" : "";
export default {
  allowedDevOrigins: ["*.local", "192.168.*.*", "10.*.*.*", "172.*.*.*", "147.142.*.*"],
  ...(isStatic ? { output: "export", basePath, images: { unoptimized: true } } : {}),
};
