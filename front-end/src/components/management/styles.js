// Lớp Tailwind dùng chung cho khu vực quản lý, theo ngôn ngữ thiết kế Lara Light Indigo của PrimeReact.
const ring = "focus-visible:shadow-[0_0_0_0.2rem_#c7d2fe]";

const inputClass = "w-full h-11 mt-1 px-3 bg-white text-gray-700 border border-gray-300 rounded-md transition hover:border-indigo-500 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_0_0.2rem_#c7d2fe] disabled:bg-gray-100 disabled:text-gray-400";
const areaClass = "w-full mt-1 px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded-md transition hover:border-indigo-500 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_0_0.2rem_#c7d2fe] disabled:bg-gray-100 disabled:text-gray-400";
const primaryButton = `px-5 h-10 rounded-md bg-indigo-500 text-white font-medium border border-indigo-500 hover:bg-indigo-600 hover:border-indigo-600 transition cursor-pointer ${ring} disabled:opacity-60 disabled:cursor-not-allowed`;
const outlineButton = `px-4 h-10 rounded-md bg-transparent text-indigo-500 font-medium border border-indigo-500 hover:bg-indigo-50 transition cursor-pointer ${ring} disabled:opacity-60 disabled:cursor-not-allowed`;
const dangerButton = `px-5 h-10 rounded-md bg-red-500 text-white font-medium hover:bg-red-600 transition cursor-pointer ${ring} disabled:opacity-60 disabled:cursor-not-allowed`;
const linkClass = "text-indigo-500 hover:text-indigo-600 hover:underline underline-offset-4 transition";

// Nhãn trạng thái giống PrimeReact Tag bản nhẹ.
const badgeClass = (tone) => `inline-block rounded-md px-2 py-0.5 text-xs font-bold ${{
    good: "bg-green-100 text-green-700",
    muted: "bg-gray-100 text-gray-600",
    bad: "bg-red-100 text-red-600",
    wait: "bg-amber-100 text-amber-700"
}[tone] ?? "bg-gray-100 text-gray-600"}`;

export { inputClass, areaClass, primaryButton, outlineButton, dangerButton, linkClass, badgeClass };
