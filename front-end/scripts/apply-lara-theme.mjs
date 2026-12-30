// Áp dụng theme PrimeReact Lara Light Indigo cho toàn bộ giao diện.
// Chạy một lần tại thư mục front-end:  node scripts/apply-lara-theme.mjs
// Xem trước không ghi file:           node scripts/apply-lara-theme.mjs --dry
// An toàn khi chạy lại (idempotent). Nên commit hoặc sao lưu code trước khi chạy.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dry = process.argv.includes("--dry");
const src = join(process.cwd(), "src");
if (!existsSync(src)) {
    console.error("Không thấy thư mục src. Hãy chạy lệnh trong thư mục front-end.");
    process.exit(1);
}

// 1) Giữ màu đỏ cho cảnh báo và lỗi (màu ngữ nghĩa), tránh bị đổi sang indigo ở bước 2.
const protect = [
    [/text-red-500 font-medium/g, "text-red-600 font-medium"],
    [/"text-red-500" : ""/g, '"text-red-600" : ""'],
    [/border-l-4 border-red-500/g, "border-l-4 border-red-600"],
    [/role="alert" className="text-red-500"/g, 'role="alert" className="text-red-600"']
];

// 2) Màu nhấn đen và đỏ của giao diện cũ chuyển sang màu chủ đạo indigo của Lara.
//    Thứ tự quan trọng: mẫu dài và có tiền tố đi trước.
const tokens = [
    ["disabled:hover:bg-black", "disabled:hover:bg-indigo-500"],
    ["hover:file:bg-red-500", "hover:file:bg-indigo-600"],
    ["file:bg-black", "file:bg-indigo-500"],
    ["hover:bg-red-500", "hover:bg-indigo-600"],
    ["hover:bg-gray-400", "hover:bg-indigo-600"],
    ["hover:bg-gray-800", "hover:bg-indigo-600"],
    ["hover:bg-black", "hover:bg-indigo-500"],
    ["bg-black", "bg-indigo-500"],
    ["hover:text-red-600", "hover:text-indigo-600"],
    ["hover:text-red-500", "hover:text-indigo-500"],
    ["hover:text-black", "hover:text-indigo-500"],
    ["text-red-500", "text-indigo-500"],
    ["text-black", "text-gray-800"],
    ["focus-visible:outline-red-500", "focus-visible:outline-indigo-500"],
    ["focus:border-red-500", "focus:border-indigo-500"],
    ["focus:border-blue-500", "focus:border-indigo-500"],
    ["focus:ring-blue-100", "focus:ring-indigo-100"],
    ["checked:border-red-500", "checked:border-indigo-500"],
    ["checked:after:bg-red-500", "checked:after:bg-indigo-500"],
    ["border-red-500", "border-indigo-500"],
    ["hover:border-black", "hover:border-indigo-500"],
    ["border-black", "border-indigo-500"]
];
const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const tokenRules = tokens.map(([from, to]) => [
    new RegExp(`(?<![\\w:\\[\\]&.\\-])${escapeRe(from)}(?![\\w\\-/])`, "g"), to
]);

// 3) TabView: bỏ phần tạo kiểu thủ công để dùng đúng giao diện tab của theme.
const tabRules = [
    [/^const headerClass = .*;\r?\n/gm, ""],
    [/^const headerLink = .*;\r?\n/gm, ""],
    [/^\s*const tabPt = .*;\r?\n/gm, ""],
    [/\s+headerClassName=\{headerClass\}/g, ""],
    [/\s+pt=\{tabPt\}/g, ""],
    [/\s+pt=\{\{ headerAction: \{ className: headerLink \} \}\}/g, ""],
    [/\s+pt=\{\{\s*nav: \{[^\n]*\},\s*inkbar: \{[^\n]*\}\s*\}\}/g, ""],
    [/panelContainerClassName="pt-8 \[&>\.p-hidden\]:hidden"/g, 'panelContainerClassName="[&>.p-hidden]:hidden"']
];

const skip = (path) => path.split(sep).includes("images");
const files = [];
const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) { if (!skip(full)) walk(full); }
        else if (/\.(jsx|js)$/.test(entry.name)) files.push(full);
    }
};
walk(src);

let changed = 0;
for (const file of files) {
    const original = readFileSync(file, "utf8");
    let text = original;
    for (const [pattern, to] of protect) text = text.replace(pattern, to);
    for (const [pattern, to] of tokenRules) text = text.replace(pattern, to);
    if (text.includes("TabView")) for (const [pattern, to] of tabRules) text = text.replace(pattern, to);
    if (text !== original) {
        changed += 1;
        console.log((dry ? "[dry] " : "") + "cập nhật", relative(process.cwd(), file));
        if (!dry) writeFileSync(file, text);
    }
}

// 4) main.jsx: nạp theme và CSS lõi của PrimeReact trước style.css.
const main = join(src, "main.jsx");
if (existsSync(main)) {
    let text = readFileSync(main, "utf8");
    if (!text.includes("lara-light-indigo")) {
        const eol = text.includes("\r\n") ? "\r\n" : "\n";
        const lines = [
            "import 'primereact/resources/themes/lara-light-indigo/theme.css'",
            "import 'primereact/resources/primereact.min.css'"
        ].join(eol) + eol;
        const marker = /^import 'primeicons\/primeicons\.css'\s*$/m;
        const next = marker.test(text)
            ? text.replace(marker, (line) => lines + line.trimEnd())
            : lines + text;
        console.log((dry ? "[dry] " : "") + "cập nhật src/main.jsx (nạp theme Lara Light Indigo)");
        if (!dry) writeFileSync(main, next);
        changed += 1;
    }
}

console.log(`\nXong: ${changed} file ${dry ? "sẽ được " : "đã "}thay đổi trên ${files.length} file kiểm tra.`);
if (!dry) console.log("Tiếp theo: chạy npm run dev và nhấn Ctrl+F5 trên trình duyệt.");
