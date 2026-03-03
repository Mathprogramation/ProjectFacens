(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive/Desktop/ADS/admin-panel/app/dashboard/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/ADS/admin-panel/node_modules/chart.js/dist/chart.js [app-client] (ecmascript) <locals>");
"use client";
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Chart"].register(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CategoryScale"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ArcElement"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LinearScale"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["BarElement"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LineElement"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PointElement"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Title"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Tooltip"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Legend"]);
function DashboardPage() {
    const dashSolicitationStatus = {
        labels: [
            "Pendente",
            "Em andamento",
            "Concluída"
        ],
        datasets: [
            {
                label: "Solicitaçõess",
                data: [
                    12,
                    8,
                    20
                ],
                backgroundColor: [
                    "#f87171",
                    "#fbbf24",
                    "#34d399"
                ],
                borderRadius: 4
            }
        ]
    };
    const dashSolicitationCategories = {
        labels: [
            "Infraestrutura",
            "Elétrico",
            "Segurança",
            "Social",
            "Elevador"
        ],
        datasets: [
            {
                label: "Categorias",
                data: [
                    14,
                    5,
                    6,
                    2,
                    5
                ],
                backgroundColor: [
                    "#f87171",
                    "#fbbf24",
                    "#34d399"
                ],
                borderRadius: 4
            }
        ]
    };
    const dashSolicitationVolume = {
        datasets: [
            {
                label: "Solicitações por dia",
                data: [
                    {
                        x: "Janeiro",
                        y: 5
                    },
                    {
                        x: "Fevereiro",
                        y: 12
                    },
                    {
                        x: "Março",
                        y: 9
                    },
                    {
                        x: "Abril",
                        y: 15
                    },
                    {
                        x: "Maio",
                        y: 14
                    },
                    {
                        x: "Junho",
                        y: 16
                    }
                ],
                borderColor: "#34d399",
                backgroundColor: "rgba(52,211,153,0.2)",
                tension: 0.4,
                fill: false
            }
        ]
    };
    const optionsSolicitationStatus = {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            },
            title: {
                display: true,
                text: "Status das Solicitações"
            }
        }
    };
    const optionsSolicitationCategories = {
        responsive: true,
        indexAxis: "y",
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: "Categorias mais solicitadas"
            }
        },
        scales: {
            x: {
                beginAtZero: true
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-screen flex flex-col items-center justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$ADS$2f$admin$2d$panel$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
            title: "DASHBORAD",
            width: "100%",
            height: "100%",
            src: "https://app.powerbi.com/view?r=eyJrIjoiM2NiODA5MTUtZDI1NC00MDUwLWEzMmQtZmI0NTRmY2ZjZDA5IiwidCI6IjU5ZDRmMjQ5LTA1MjAtNDZjZi1iNmIyLTg3M2Q1ZGE1NDNmZSJ9",
            allowFullScreen: true
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/app/dashboard/page.tsx",
            lineNumber: 131,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/ADS/admin-panel/app/dashboard/page.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_c = DashboardPage;
var _c;
__turbopack_context__.k.register(_c, "DashboardPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=OneDrive_Desktop_ADS_admin-panel_app_dashboard_page_tsx_4222bbf2._.js.map