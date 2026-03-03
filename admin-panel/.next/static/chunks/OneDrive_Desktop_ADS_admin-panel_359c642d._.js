(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Sidebar() {
    _s();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const logOff = ()=>{
        document.cookie = "communityon_admin-token=1; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        router.push("/login");
    };
    if (pathName === "/login") {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-full w-full px-3 pt-4 border-r border-gray-600 bg-primary overflow-y-auto relative scrollbar-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-xl font-semibold text-zinc-200 w-full px-1",
                children: "CommunityOn"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full mt-4 flex flex-col relative scrollbar-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "pb-2 scrollbar-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-zinc-500 text-xs font-semibold pb-3 pt-6",
                                children: "NAVEGAÇÃO"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex flex-col gap-y-1 *:text-zinc-300 *:cursor-pointer *:hover:text-zinc-200 *:w-full *:h-[45px] *:flex *:items-center *:gap-x-3 *:px-3 *:rounded *:transition-colors *:duration-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "panel" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("panel");
                                            router.push("/painel");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-desktop"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 42,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Painel geral"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 43,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 31,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "dashboard" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("dashboard");
                                            router.push("/dashboard");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-chart-pie"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 56,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Dashboards"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 57,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "profile" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>setSelected("profile"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-user"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 67,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Perfil"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 68,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-zinc-500 text-xs font-semibold pb-3 pt-6",
                                children: "CONTROLE"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex flex-col gap-y-1 *:text-zinc-300 *:cursor-pointer *:hover:text-zinc-200 *:w-full *:h-[45px] *:flex *:items-center *:gap-x-3 *:px-3 *:rounded *:transition-colors *:duration-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "bookings" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("bookings");
                                            router.push("/agendamentos");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-calendar"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 88,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Agendamentos"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 89,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "avisos" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("avisos");
                                            router.push("/avisos");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-bell"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 103,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Avisos"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 104,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "colaboradores" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("colaboradores");
                                            router.push("/colaboradores");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-face-smile"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 118,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Colaboradores"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 119,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "espacos" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("espacos");
                                            router.push("/espacos");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-map-marker"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 133,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Espaços"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 134,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "moradores" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("moradores");
                                            router.push("/moradores");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-users"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 148,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Moradores"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 149,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "solicitations" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("solicitations");
                                            router.push("/solicitacoes");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-flag"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 163,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Solicitações"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 164,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-zinc-500 text-xs font-semibold pb-3 pt-6",
                                children: "UTILIDADES"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex flex-col gap-y-1 *:text-zinc-300 *:cursor-pointer *:hover:text-zinc-200 *:w-full *:h-[45px] *:flex *:items-center *:gap-x-3 *:px-3 *:rounded *:transition-colors *:duration-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "reports" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>setSelected("reports"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-file"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 181,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Relatórios"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 182,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "insights" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("insights");
                                            router.push("/insights");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-lightbulb"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 196,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Insights com IA"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 197,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-zinc-500 text-xs font-semibold pb-3 pt-6",
                                children: "OUTROS"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex flex-col gap-y-1 *:text-zinc-300 *:cursor-pointer *:hover:text-zinc-200 *:w-full *:h-[45px] *:flex *:items-center *:gap-x-3 *:px-3 *:rounded *:transition-colors *:duration-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "settings" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>{
                                            setSelected("settings"), router.push("/panel/settings");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-cog"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 216,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Configurações"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 217,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "help" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>setSelected("help"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-question"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 228,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Ajuda"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 229,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 220,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: selected === "help" ? "bg-secondary !text-white" : "hover:bg-secondary/50",
                                        onClick: ()=>logOff(),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "pi pi-sign-out -rotate-180"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 240,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Sair"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 241,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 232,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sticky bottom-0 start-0 py-5 w-full flex gap-x-2 items-center border-t bg-primary border-secondary z-50 text-zinc-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-full bg-secondary size-[40px]"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-x-2 items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold",
                                                children: "Admin"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 250,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-zinc-200 rounded flex gap-x-1 items-center px-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-full size-[7px] bg-lime-600 shrink-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                        lineNumber: 252,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-zinc-800 text-[10px]",
                                                        children: "online"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                        lineNumber: 253,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                                lineNumber: 251,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-zinc-200",
                                        children: "João Savioli"
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                        lineNumber: 256,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                        lineNumber: 246,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sidebar.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(Sidebar, "/ctu/sHKdrih376xqW7VbmYviEY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/ADS/admin-panel/utils/pathUtils.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GetPathForBreadCrumb",
    ()=>GetPathForBreadCrumb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function GetPathForBreadCrumb() {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const segments = path.split("/").filter(Boolean);
    return segments.map((seg, i)=>({
            label: seg.charAt(0).toUpperCase() + seg.slice(1),
            redirectTo: segments.slice(0, i + 1).join("/")
        }));
}
_s(GetPathForBreadCrumb, "kx72sda92+XlSh1QiZvq/YVQxpY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = GetPathForBreadCrumb;
var _c;
__turbopack_context__.k.register(_c, "GetPathForBreadCrumb");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BreadCrumb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
;
function BreadCrumb(param) {
    let { items, className } = param;
    var _Object_entries_find;
    const pagesCategories = {
        Navegação: [
            "painel",
            "dashboard",
            "perfil"
        ],
        Controle: [
            "solicitacoes",
            "agendamentos",
            "avisos",
            "moradores",
            "espacos"
        ],
        Utilidades: [
            "relatorios",
            "insights"
        ]
    };
    const category = (_Object_entries_find = Object.entries(pagesCategories).find((param)=>{
        let [_, values] = param;
        return values.includes(items[0].label.toLowerCase());
    })) === null || _Object_entries_find === void 0 ? void 0 : _Object_entries_find[0];
    const fullItems = category ? [
        {
            label: category
        },
        ...items
    ] : items;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "breadcrumb",
        className: " flex items-center gap-x-1.5 text-sm ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/home",
                className: "mb-[-2px] text-blue-600 hover:text-blue-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    className: "pi pi-home",
                    style: {
                        fontSize: "0.9rem"
                    }
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "pi pi-angle-right text-zinc-600",
                style: {
                    fontSize: "0.8rem"
                }
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            fullItems.map((item, index)=>{
                const isLast = index == fullItems.length - 1;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                    children: [
                        !isLast && item.redirectTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: item.redirectTo,
                            className: "text-blue-500 hover:underline hover:text-blue-600 cursor-pointer",
                            children: item.label
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                            lineNumber: 54,
                            columnNumber: 15
                        }, this),
                        !isLast && !item.redirectTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-zinc-600",
                            children: item.label
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                            lineNumber: 63,
                            columnNumber: 15
                        }, this),
                        isLast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-zinc-600",
                            children: item.label
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                            lineNumber: 65,
                            columnNumber: 24
                        }, this),
                        !isLast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "pi pi-angle-right text-zinc-600",
                            style: {
                                fontSize: "0.8rem"
                            }
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                            lineNumber: 68,
                            columnNumber: 15
                        }, this)
                    ]
                }, index, true, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
                    lineNumber: 52,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_c = BreadCrumb;
var _c;
__turbopack_context__.k.register(_c, "BreadCrumb");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$utils$2f$pathUtils$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/utils/pathUtils.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$components$2f$layout$2f$breadCrumb$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/breadCrumb.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function SectionTitle(param) {
    let { title, subTitle } = param;
    _s();
    const breadCrumbItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$utils$2f$pathUtils$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GetPathForBreadCrumb"])();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    if (path === "/login") return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full pb-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full pb-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$components$2f$layout$2f$breadCrumb$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    items: breadCrumbItems
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-4xl font-semibold",
                children: title
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-sm text-zinc-600 font-medium",
                children: subTitle
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(SectionTitle, "kx72sda92+XlSh1QiZvq/YVQxpY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = SectionTitle;
var _c;
__turbopack_context__.k.register(_c, "SectionTitle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionLayout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$components$2f$layout$2f$sectionTitle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionTitle.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function SectionLayout(param) {
    let { children } = param;
    _s();
    const labels = {
        painel: {
            title: "Painel Geral",
            subTitle: "Informações gerais para visualização rápida"
        },
        dashboard: {
            title: "Dashboard",
            subTitle: "Analise seus dados com gráficos visuais"
        },
        solicitacoes: {
            title: "Solicitações",
            subTitle: "Visualize e controle as solicitações dos seus moradores"
        },
        agendamentos: {
            title: "Agendamentos",
            subTitle: "Visualize e controle os agendamentos dos espaços sociais"
        },
        espacos: {
            title: "Espaços",
            subTitle: "Visualize e cadastre espaços sociais do seu condomínio"
        },
        moradores: {
            title: "Moradores",
            subTitle: "Visualize e controle os moradores do seu condomínio"
        },
        avisos: {
            title: "Avisos",
            subTitle: "Publique avisos importantes para os moradores"
        },
        colaboradores: {
            title: "Colaboradores",
            subTitle: "Viualize e cadastre os fornecedores de serviços do seu condomínio"
        },
        insights: {
            title: "Insights",
            subTitle: "Análises inteligentes geradas automaticamente pelo sistema"
        }
    };
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const isLoginPage = path === "/login";
    const segments = path.split("/").filter(Boolean);
    const currentPage = segments[segments.length - 1];
    var _labels_currentPage;
    const pageData = (_labels_currentPage = labels[currentPage]) !== null && _labels_currentPage !== void 0 ? _labels_currentPage : {
        title: "Página não encontrada",
        subTitle: ""
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full min-h-screen ".concat(!isLoginPage ? "pl-[260px]" : ""),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-full ".concat(!isLoginPage ? "py-12 px-4" : ""),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$components$2f$layout$2f$sectionTitle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    title: pageData.title,
                    subTitle: pageData.subTitle
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionLayout.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionLayout.tsx",
            lineNumber: 65,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/layout/sectionLayout.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_s(SectionLayout, "kx72sda92+XlSh1QiZvq/YVQxpY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = SectionLayout;
var _c;
__turbopack_context__.k.register(_c, "SectionLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/ADS/admin-panel/context/MockDataContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BookablePlace",
    ()=>BookablePlace,
    "Booking",
    ()=>Booking,
    "Collaborator",
    ()=>Collaborator,
    "Insight",
    ()=>Insight,
    "MockDataContext",
    ()=>MockDataContext,
    "MockDataProvider",
    ()=>MockDataProvider,
    "Notification",
    ()=>Notification,
    "Solicitation",
    ()=>Solicitation,
    "UserData",
    ()=>UserData,
    "useMockData",
    ()=>useMockData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$primereact$2f$toast$2f$toast$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/primereact/toast/toast.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const MockDataContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({});
class UserData {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "place", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "age", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "phone", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "avatar", void 0);
    }
}
class Collaborator {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "createdAt", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "age", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "phone", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "avatar", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "occupations", []);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "workSchedule", void 0); //formato padrão: 07:00-18:00
    }
}
class Solicitation {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "title", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "text", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "place", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "date", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "tags", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "creatorData", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "assignedColabs", []);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "status", void 0);
    }
}
class BookablePlace {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "schedule", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "maxGuests", void 0);
    }
}
class Booking {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "placeData", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "description", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "guests", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "date", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "period", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "creatorData", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "status", "Pendente");
    }
}
class Notification {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "title", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "description", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "releaseDate", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "target", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "status", "Pendente");
    }
}
class Insight {
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "id", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "title", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "category", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "description", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "createdAt", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "metrics", []);
    }
}
function MockDataProvider(param) {
    let { children } = param;
    _s();
    const toast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const showToast = (param)=>{
        let { type, title, text, duration } = param;
        var _toast_current;
        if (!toast.current) return;
        (_toast_current = toast.current) === null || _toast_current === void 0 ? void 0 : _toast_current.show({
            severity: type,
            summary: title,
            detail: text,
            life: duration
        });
    };
    const [mockSolicitations, setMockSolicitations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            title: "Vazamento de água na rua principal",
            text: "Há um vazamento constante próximo ao número 215 da Rua das Flores. A água está se espalhando pela calçada e já formou poças na rua.",
            place: "Rua das Flores, 215 - Centro",
            date: "2025-10-15T09:30:00",
            tags: [
                "Infraestrutura",
                "Água",
                "Urgente",
                "Trânsito"
            ],
            creatorData: {
                id: 101,
                name: "Lucas Andrade",
                place: "Rua das Acácias, 50",
                age: 32,
                phone: "(11) 99876-4321",
                avatar: "https://i.pravatar.cc/150?img=12"
            },
            assignedColabs: [],
            status: "Em andamento"
        },
        {
            id: 2,
            title: "Poste de iluminação apagado",
            text: "O poste próximo à entrada da praça do bairro está apagado há mais de uma semana. A área fica muito escura à noite.",
            place: "Praça São Pedro - Vila Verde",
            date: "2025-10-12T18:45:00",
            tags: [
                "Iluminação",
                "Segurança"
            ],
            creatorData: {
                id: 102,
                name: "Mariana Costa",
                place: "Rua Bela Vista, 120",
                age: 27,
                phone: "(11) 98412-7689",
                avatar: "https://i.pravatar.cc/150?img=8"
            },
            assignedColabs: [],
            status: "Pendente"
        },
        {
            id: 3,
            title: "Coleta de lixo atrasada",
            text: "O caminhão de coleta não passou nos últimos três dias, e o lixo está se acumulando em frente às casas.",
            place: "Rua Dom Pedro II - Jardim Esperança",
            date: "2025-10-10T07:20:00",
            tags: [
                "Limpeza",
                "Serviços Públicos"
            ],
            creatorData: {
                id: 103,
                name: "Fernando Ribeiro",
                place: "Rua Dom Pedro II, 210",
                age: 45,
                phone: "(11) 99715-3098",
                avatar: "https://i.pravatar.cc/150?img=15"
            },
            assignedColabs: [],
            status: "Concluído"
        },
        {
            id: 4,
            title: "Buraco na pista próximo à escola",
            text: "Um buraco grande se formou na rua em frente à Escola Estadual Monteiro Lobato, oferecendo risco aos motoristas.",
            place: "Rua das Palmeiras, 89 - Vila Nova",
            date: "2025-10-18T14:10:00",
            tags: [
                "Infraestrutura",
                "Trânsito"
            ],
            creatorData: {
                id: 104,
                name: "Beatriz Nogueira",
                place: "Rua das Palmeiras, 120",
                age: 29,
                phone: "(11) 99604-7782",
                avatar: "https://i.pravatar.cc/150?img=3"
            },
            assignedColabs: [],
            status: "Pendente"
        },
        {
            id: 5,
            title: "Árvore caída bloqueando calçada",
            text: "Uma árvore caiu com o vento forte da última noite e está impedindo a passagem de pedestres.",
            place: "Av. Brasil, 500 - Jardim América",
            date: "2025-10-19T08:15:00",
            tags: [
                "Meio Ambiente",
                "Segurança"
            ],
            creatorData: {
                id: 105,
                name: "Paulo Henrique",
                place: "Av. Brasil, 470",
                age: 38,
                phone: "(11) 99588-1133",
                avatar: "https://i.pravatar.cc/150?img=10"
            },
            assignedColabs: [],
            status: "Em andamento"
        }
    ]);
    const [mockCollaborators, setMockCollaborators] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            name: "Carlos Henrique",
            createdAt: "2025-06-14",
            age: 42,
            phone: "(11) 99845-2211",
            avatar: "https://randomuser.me/api/portraits/men/45.jpg",
            occupations: [
                "Zelador",
                "Manutenção geral"
            ],
            workSchedule: "07:00-17:00"
        },
        {
            id: 2,
            name: "Marcos Paulo",
            createdAt: "2024-08-04",
            age: 35,
            phone: "(11) 99230-5582",
            avatar: "https://randomuser.me/api/portraits/men/23.jpg",
            occupations: [
                "Encanador",
                "Hidráulica"
            ],
            workSchedule: "08:00-18:00"
        },
        {
            id: 3,
            name: "Juliana Ribeiro",
            createdAt: "2023-01-29",
            age: 29,
            phone: "(11) 98765-7720",
            avatar: "https://randomuser.me/api/portraits/women/30.jpg",
            occupations: [
                "Eletricista",
                "Instalações residenciais"
            ],
            workSchedule: "09:00-19:00"
        },
        {
            id: 4,
            name: "Anderson Lima",
            createdAt: "2024-03-15",
            age: 38,
            phone: "(11) 99123-3345",
            avatar: "https://randomuser.me/api/portraits/men/56.jpg",
            occupations: [
                "Jardineiro",
                "Paisagismo"
            ],
            workSchedule: "06:00-15:00"
        }
    ]);
    const [mockResidents, setMockResidents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            name: "Carlos Nunes",
            place: "Bloco A - 202",
            age: 32,
            phone: "(11) 98844-1122",
            email: "carlos.nunes@example.com",
            role: "morador",
            createdAt: "2024-03-15",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            id: 2,
            name: "Mariana Silva",
            place: "Bloco B - 405",
            age: 27,
            phone: "(11) 98233-7789",
            email: "mariana.silva@example.com",
            role: "morador",
            createdAt: "2024-06-02",
            avatar: "https://randomuser.me/api/portraits/women/45.jpg"
        },
        {
            id: 3,
            name: "Diego Rocha",
            place: "Bloco C - 101",
            age: 29,
            phone: "(11) 97655-4422",
            email: "diego.rocha@example.com",
            role: "morador",
            createdAt: "2024-07-11",
            avatar: "https://randomuser.me/api/portraits/men/41.jpg"
        },
        {
            id: 4,
            name: "Ana Paula Mendes",
            place: "Bloco D - 302",
            age: 35,
            phone: "(11) 98555-0098",
            email: "ana.mendes@example.com",
            role: "síndico",
            createdAt: "2023-12-22",
            avatar: "https://randomuser.me/api/portraits/women/62.jpg"
        },
        {
            id: 5,
            name: "Rogério Lima",
            place: "Bloco E - 105",
            age: 41,
            phone: "(11) 98777-5532",
            email: "rogerio.lima@example.com",
            role: "morador",
            createdAt: "2024-05-09",
            avatar: "https://randomuser.me/api/portraits/men/55.jpg"
        },
        {
            id: 6,
            name: "Juliana Torres",
            place: "Bloco A - 305",
            age: 25,
            phone: "(11) 98322-6711",
            email: "juliana.torres@example.com",
            role: "administrador",
            createdAt: "2023-11-30",
            avatar: "https://randomuser.me/api/portraits/women/33.jpg"
        },
        {
            id: 7,
            name: "Felipe Andrade",
            place: "Bloco B - 104",
            age: 38,
            phone: "(11) 98761-2309",
            email: "felipe.andrade@example.com",
            role: "morador",
            createdAt: "2024-02-18",
            avatar: "https://randomuser.me/api/portraits/men/28.jpg"
        },
        {
            id: 8,
            name: "Patrícia Gomes",
            place: "Bloco C - 203",
            age: 30,
            phone: "(11) 98622-1133",
            email: "patricia.gomes@example.com",
            role: "morador",
            createdAt: "2024-04-12",
            avatar: "https://randomuser.me/api/portraits/women/24.jpg"
        }
    ]);
    const [mockBookablePlaces, setMockBookablePlaces] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            name: "Salão de Festas",
            schedule: "SEG-DOM/08:00-23:00",
            maxGuests: 50
        },
        {
            id: 2,
            name: "Churrasqueira 1",
            schedule: "SEG-DOM/09:00-22:00",
            maxGuests: 30
        },
        {
            id: 3,
            name: "Quadra Poliesportiva",
            schedule: "SEG-DOM/07:00-21:00"
        },
        {
            id: 4,
            name: "Sala de Reuniões",
            schedule: "SEX-DOM/08:00-20:00",
            maxGuests: 20
        }
    ]);
    const [mockBookings, SetMockBookings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            placeData: {
                id: 1,
                name: "Salão de Festas",
                schedule: "08:00-23:00",
                maxGuests: 50
            },
            description: "Aniversário da Júlia 🎉",
            guests: 40,
            date: "2025-11-02",
            period: "17:00-22:00",
            creatorData: {
                id: 1,
                name: "Carlos Nunes",
                place: "Bloco A - 202",
                age: 32,
                phone: "(11) 98844-1122",
                avatar: "/avatars/carlos.png"
            },
            status: "Aprovado"
        },
        {
            id: 2,
            placeData: {
                id: 2,
                name: "Churrasqueira 1",
                schedule: "09:00-22:00",
                maxGuests: 15
            },
            description: "Churrasco dos amigos 🍖",
            guests: 12,
            date: "2025-11-05",
            period: "12:00-18:00",
            creatorData: {
                id: 2,
                name: "Mariana Silva",
                place: "Bloco B - 405",
                age: 27,
                phone: "(11) 98233-7789",
                avatar: "/avatars/mariana.png"
            },
            status: "Pendente"
        },
        {
            id: 3,
            placeData: {
                id: 3,
                name: "Quadra Poliesportiva",
                schedule: "07:00-21:00"
            },
            description: "Campeonato de futsal",
            guests: 10,
            date: "2025-11-10",
            period: "08:00-12:00",
            creatorData: {
                id: 3,
                name: "Diego Rocha",
                place: "Bloco C - 101",
                age: 29,
                phone: "(11) 97655-4422",
                avatar: "/avatars/diego.png"
            },
            status: "Pendente"
        },
        {
            id: 4,
            placeData: {
                id: 4,
                name: "Sala de Reuniões",
                schedule: "08:00-20:00",
                maxGuests: 10
            },
            description: "Reunião do condomínio",
            guests: 8,
            date: "2025-11-12",
            period: "18:30-20:00",
            creatorData: {
                id: 4,
                name: "Ana Paula Mendes",
                place: "Bloco D - 302",
                age: 35,
                phone: "(11) 98555-0098",
                avatar: "/avatars/ana.png"
            },
            status: "Concluído"
        },
        {
            id: 5,
            placeData: {
                id: 5,
                name: "Piscina",
                schedule: "06:00-20:00"
            },
            description: "Aula de natação infantil 🏊‍♂️",
            guests: 6,
            date: "2025-11-15",
            period: "09:00-10:30",
            creatorData: {
                id: 5,
                name: "Rogério Lima",
                place: "Bloco E - 105",
                age: 41,
                phone: "(11) 98777-5532",
                avatar: "/avatars/rogerio.png"
            },
            status: "Aprovado"
        }
    ]);
    const [mockNotifications, setMockNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            title: "Manutenção na Piscina",
            description: "A piscina estará interditada entre os dias 23 e 25 de outubro para manutenção preventiva nas bombas e filtros.",
            releaseDate: new Date("2025-10-22"),
            target: {
                blocks: "A, B",
                floors: "Térreo-2",
                apartments: ""
            },
            status: "Pendente"
        },
        {
            id: 2,
            title: "Limpeza de Caixa d’Água",
            description: "A limpeza das caixas d’água será realizada no dia 28 de outubro. A água poderá ficar turva durante o procedimento.",
            releaseDate: new Date("2025-10-20"),
            target: {
                blocks: "C",
                floors: "",
                apartments: "201-210"
            },
            status: "Enviada"
        },
        {
            id: 3,
            title: "Reunião de Condomínio",
            description: "Convidamos todos os moradores para a reunião do condomínio que ocorrerá no salão de festas às 19h do dia 30 de outubro.",
            releaseDate: new Date("2025-10-19"),
            status: "Enviada"
        },
        {
            id: 4,
            title: "Troca de Lâmpadas",
            description: "A equipe de manutenção realizará a troca das lâmpadas queimadas nas áreas comuns na manhã de 25 de outubro.",
            releaseDate: new Date("2025-10-21"),
            target: {
                blocks: "B",
                floors: "1-3",
                apartments: ""
            },
            status: "Pendente"
        },
        {
            id: 5,
            title: "Campanha de Reciclagem",
            description: "Durante o mês de novembro, haverá pontos de coleta de materiais recicláveis no térreo de cada bloco.",
            releaseDate: new Date("2025-10-18"),
            status: "Enviada"
        }
    ]);
    const [mockInsights, setMockInsights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            title: "Aumento de solicitações de manutenção em dias chuvosos",
            category: "Clima e Manutenção",
            description: "Análise dos últimos 30 dias mostra um aumento de 45% em solicitações de manutenção hidráulica durante períodos de chuva intensa.",
            createdAt: new Date("2025-10-20"),
            metrics: [
                {
                    label: "Aumento",
                    value: 45,
                    type: "percentage"
                },
                {
                    label: "Período",
                    value: "30 dias",
                    type: "time"
                },
                {
                    label: "Categoria",
                    value: "Hidráulica",
                    type: "category"
                }
            ]
        }
    ]);
    const setCollaborator = (solicitationId, collaboratorIds)=>{
        setMockSolicitations((prev)=>prev.map((s)=>s.id === solicitationId ? {
                    ...s,
                    status: "Pendente",
                    assignedColabs: collaboratorIds
                } : s));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MockDataContext.Provider, {
        value: {
            mockSolicitations,
            mockCollaborators,
            setCollaborator,
            mockBookings,
            SetMockBookings,
            mockBookablePlaces,
            setMockBookablePlaces,
            mockResidents,
            setMockResidents,
            showToast,
            mockNotifications,
            setMockNotifications,
            mockInsights
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$primereact$2f$toast$2f$toast$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                ref: toast,
                position: "top-right"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/context/MockDataContext.tsx",
                lineNumber: 574,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/context/MockDataContext.tsx",
        lineNumber: 557,
        columnNumber: 5
    }, this);
}
_s(MockDataProvider, "Xc7kE7HnxBU7nmQK+wn8E+OpQ/M=");
_c = MockDataProvider;
function useMockData() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MockDataContext);
}
_s1(useMockData, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "MockDataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=OneDrive_Desktop_ADS_admin-panel_359c642d._.js.map