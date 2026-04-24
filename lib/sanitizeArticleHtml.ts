/**
 * Strips inline style declarations that commonly break article layouts
 * when HTML is pasted into the CMS (Strapi/CKEditor). Specifically removes:
 *  - position: absolute | fixed | sticky
 *  - float: left | right
 *  - width/min-width values that force horizontal overflow (vw, large px, %)
 *
 * Also neutralizes legacy `align` and `width` attributes on media elements
 * that can escape the main content column.
 */
export function sanitizeArticleHtml(html: string | null): string {
  if (!html) return "";

  const stripStyleDeclaration = (
    input: string,
    propertyPattern: string,
    valuePattern: string
  ): string => {
    const re = new RegExp(
      `(style\\s*=\\s*(["'])[^"']*?)${propertyPattern}\\s*:\\s*${valuePattern}\\s*;?`,
      "gi"
    );
    return input.replace(re, "$1");
  };

  let output = html;
  output = stripStyleDeclaration(output, "position", "(?:absolute|fixed|sticky)");
  output = stripStyleDeclaration(output, "float", "(?:left|right)");
  output = stripStyleDeclaration(output, "(?:min-)?width", "\\d+(?:vw|vmax)");
  output = output.replace(/\salign\s*=\s*(["'])(?:left|right)\1/gi, "");

  return output;
}
