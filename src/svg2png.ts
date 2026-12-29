import { initWasm, Resvg } from "@resvg/resvg-wasm";
import resvg from "@resvg/resvg-wasm/index_bg.wasm";

let resvgReady: Promise<void> | null = null;
function init() {
  resvgReady ??= initWasm(resvg);
  return resvgReady;
}

export async function svgToPng(
  ...opts: ConstructorParameters<typeof Resvg>
): Promise<Uint8Array> {
  await init();
  const resvg = new Resvg(...opts);
  try {
    const image = resvg.render();
    try {
      // asPng returns its own Uint8Array. Neither Wasm allocation needs to
      // survive the request or wait for JavaScript garbage collection.
      return image.asPng();
    } finally {
      image.free();
    }
  } finally {
    resvg.free();
  }
}
