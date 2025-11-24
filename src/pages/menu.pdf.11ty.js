class MenuPdf {
  data() {
    return {
      permalink: "menu.pdf",
      eleventyExcludeFromCollections: true
    };
  }

  render(data) {
    const menu = data.menu || { categories: [], items: [] };
    const siteTitle = (data.site && data.site.title) || "North Rise Cafe";
    return generatePdf(menu, siteTitle);
  }
}

module.exports = MenuPdf;

function generatePdf(menu, siteTitle) {
  const lines = [];
  const today = new Date();
  const dateLabel = today.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  lines.push("BT");
  lines.push("/F1 18 Tf");
  lines.push("50 780 Td");
  lines.push(`(${escapeText(siteTitle)} Menu) Tj`);
  lines.push("0 -22 Td");
  lines.push("/F1 10 Tf");
  lines.push(`(Generated ${escapeText(dateLabel)}) Tj`);
  lines.push("0 -26 Td");

  const categories = Array.isArray(menu.categories) ? menu.categories : [];
  const items = Array.isArray(menu.items) ? menu.items : [];

  categories.forEach((category, index) => {
    if (index > 0) {
      lines.push("0 -10 Td");
    }
    lines.push("/F1 14 Tf");
    lines.push(`(${escapeText(category.label || "")}) Tj`);
    lines.push("0 -14 Td");

    const catItems = items.filter((item) => item.category === category.id);
    catItems.forEach((item, itemIndex) => {
      if (itemIndex > 0) {
        lines.push("0 -8 Td");
      }
      lines.push("/F1 12 Tf");
      lines.push(`(${escapeText(item.name || "")}) Tj`);
      lines.push("0 -12 Td");
      lines.push("/F1 10 Tf");
      lines.push(`(${escapeText(item.note || "")}) Tj`);

      const priceText = Array.isArray(item.prices)
        ? item.prices.map((p) => `${p.label || ""}: $${p.amount || ""}`).join("   ")
        : "";
      if (priceText) {
        lines.push("0 -12 Td");
        lines.push(`(${escapeText(priceText)}) Tj`);
      }

      if (Array.isArray(item.tags) && item.tags.length) {
        const tagsText = item.tags.join(", ");
        lines.push("0 -12 Td");
        lines.push(`(${escapeText(tagsText)}) Tj`);
      }

      lines.push("0 -16 Td");
    });
  });

  lines.push("ET");

  const content = lines.join("\n");
  const contentLength = Buffer.byteLength(content, "utf8");

  const objects = [];
  const addObject = (body) => {
    objects.push(body);
    return objects.length;
  };

  const contentId = addObject(`<< /Length ${contentLength} >>\nstream\n${content}\nendstream`);
  const fontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageId = addObject(
    `<< /Type /Page /Parent 4 0 R /MediaBox [0 0 612 792] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> >> >>`
  );
  const pagesId = addObject(`<< /Type /Pages /Kids [${pageId} 0 R] /Count 1 >>`);
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((body, index) => {
    const offset = Buffer.byteLength(pdf, "utf8");
    offsets.push(offset);
    const id = index + 1;
    pdf += `${id} 0 obj\n${body}\nendobj\n`;
  });

  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}

function escapeText(value) {
  return String(value || "").replace(/[\\()]/g, (match) => `\\${match}`);
}
