import sanitizeHtml from "sanitize-html";

// Matches what the TipTap editor produces. Only https/mailto links and images.
const options: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "h1", "h2", "h3", "h4", "strong", "em", "a", "ul", "ol", "li",
    "blockquote", "code", "pre", "img", "hr", "br",
  ],
  allowedAttributes: {
    a: ["href"],
    img: ["src", "alt", "width", "height"],
    code: ["class"],
    pre: ["class"],
  },
  allowedClasses: {
    code: [/^language-[\w-]+$/],
    pre: [/^language-[\w-]+$/],
  },
  allowedSchemes: ["https", "mailto"],
  allowedSchemesByTag: { img: ["https"] },
  allowProtocolRelative: false,
};

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, options);
}
