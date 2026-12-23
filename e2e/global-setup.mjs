import { once } from "node:events";
import { server } from "../scripts/preview.mjs";

export default async function setup(config) {
  const url = new URL(config.projects[0].use.baseURL);
  server.listen(Number(url.port), url.hostname);
  await once(server, "listening");
  return async () => {
    server.close();
    await once(server, "close");
  };
}
