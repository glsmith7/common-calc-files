"use strict";

function saveWordReport(rows, filename) {
  const palette = [];
  function index(value) {
    const rgb = value.startsWith("#") ? value.slice(1).match(/../g).map(n => parseInt(n,16))
      : (value.match(/\d+/g) || []).slice(0,3).map(Number);
    if (rgb.length !== 3) return 0;
    const color = "\\red" + rgb[0] + "\\green" + rgb[1] + "\\blue" + rgb[2] + ";";
    if (!palette.includes(color)) palette.push(color);
    return palette.indexOf(color) + 1;
  }

  function escape(text) {
    return text.replace(/[\\{}]|[^\x20-\x7e]/g, char => {
      if (/[\\{}]/.test(char)) return "\\" + char;
      const unit = char.charCodeAt(0);
      return "\\u" + (unit > 32767 ? unit - 65536 : unit) + "?";
    });
  }

  const body = rows.map(({text,size,color,after,bold,bullet,source,panel}) => {
    const fill = panel ? index(panel) : 0;
    const shade = fill ? "\\shading10000\\cfpat" + fill + "\\cbpat" + fill : "";
    const link = source ? ' {\\field{\\*\\fldinst HYPERLINK "' + escape(source) +
      '"}{\\fldrslt{\\ul\\fs16\\cf' + index("#075e59") + ' see source}}}' : "";
    return "\\pard\\sa" + after * 20 + shade + (bullet ? "\\li360\\fi-240\\tx360" : "") +
      "\\f0\\fs" + size * 2 + "\\cf" + index(color) + " " + (bullet ? "\\bullet\\tab " : "") +
      (bold ? "{\\b " + escape(text) + "}" : escape(text)) + link + "\\par";
  }).join("\n");

  const rtf = "{\\rtf1\\ansi\\deff0\\uc1{\\fonttbl{\\f0\\fswiss Calibri;}}{\\colortbl;" +
    palette.join("") + "}\n" + body + "\n}";
  const url = URL.createObjectURL(new Blob([rtf], {type:"application/rtf"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
