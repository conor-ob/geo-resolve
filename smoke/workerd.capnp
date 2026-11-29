# Runs dist/worker/worker.js in workerd, the open-source runtime behind Cloudflare Workers:
# `workerd test workerd.capnp`.
using Workerd = import "/workerd/workerd.capnp";

const config :Workerd.Config = (
  services = [(name = "smoke", worker = .smoke)],
);

const smoke :Workerd.Worker = (
  modules = [(name = "worker", esModule = embed "dist/worker/worker.js")],
  compatibilityDate = "2026-11-01",
);
