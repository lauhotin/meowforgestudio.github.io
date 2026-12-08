export default function regionalLanguage(_request, { geo }) {
  let language = "en";
  switch (geo?.country?.code) {
    case "CN":
      language = "zh-Hans";
      break;
    case "HK":
    case "TW":
      language = "zh-Hant";
      break;
  }

  return new Response(language, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export const config = { path: "/api/regional-language" };
