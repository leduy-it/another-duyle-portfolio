import { createApplication } from "../../src/server/application.mjs";
import { productionStore } from "../../src/server/store.mjs";

const env = { VERCEL_ENV: "production", ...process.env };
const application = createApplication({ store: productionStore(env), env });

export default (request) => application(request);
export const config = { path: ["/api", "/api/*"] };
