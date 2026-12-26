export default {
  worker: {
    name: "theblackhole",
    compatibilityDate: "2026-11-28",
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
  },
};
