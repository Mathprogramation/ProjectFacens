(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RedirectButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function RedirectButton(param) {
    let { className, type = "square", value, description, redirectTo, indicator, status } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const redirect = ()=>{
        if (redirectTo) router.push(redirectTo);
    };
    const brokenDescription = description.split(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: redirect,
        className: "rounded-lg w-full pl-3 text-primary border-3 transition-colors duration-200 h-[90px] ".concat(className, "\n        ").concat(redirectTo ? "cursor-pointer" : "", "\n    ").concat(status == "warning" ? "bg-warning border-warning hover:bg-default " : "", "\n    ").concat(status == "warning-border" ? "bg-default border-warning hover:bg-warning" : "", "\n    ").concat(status == "normal" ? "bg-default border-primary hover:text-default hover:bg-primary" : "", "\n        ").concat(status == "dark" ? "bg-primary !text-default hover:bg-default hover:!text-primary border-primary" : ""),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "".concat(type == "wide" ? "flex" : ""),
            children: [
                value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "font-semibold text-left ".concat(type == "wide" ? "text-6xl" : "text-4xl"),
                    children: [
                        value,
                        indicator && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "pi ".concat(indicator == "grow" ? "pi-angle-double-up" : "pi-angle-double-down")
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                                lineNumber: 64,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                            lineNumber: 63,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                    lineNumber: 56,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-full ".concat(type == "square" ? "mt-0.5" : "ml-1"),
                    children: [
                        type == "square" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "w-full text-sm text-wrap line-clamp-2 leading-[1] text-left font-medium break-all whitespace-pre-line",
                            children: [
                                brokenDescription.slice(0, brokenDescription.length / 2).join(" "),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                                    lineNumber: 83,
                                    columnNumber: 15
                                }, this),
                                brokenDescription.length > 1 && brokenDescription.slice(brokenDescription.length / 2).join(" ")
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this),
                        type == "wide" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "max-w-[80%] text-left font-medium text-lg",
                            children: description
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this),
                        redirectTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "pi pi-angle-right absolute end-[5px] top-1/2 -translate-y-1/2",
                            style: {
                                fontSize: "1.3rem"
                            }
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                            lineNumber: 95,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
            lineNumber: 54,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/components/panelComponents/panelButton.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(RedirectButton, "fN7XvhJ+p5oE6+Xlo0NJmXpxjC8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = RedirectButton;
var _c;
__turbopack_context__.k.register(_c, "RedirectButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=13466_Desktop_ADS_admin-panel_components_panelComponents_panelButton_tsx_460bfd40._.js.map