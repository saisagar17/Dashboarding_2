/* ==========================================================
                        IMPORTS
========================================================== */

import {

    formatNumber,
    formatCurrency,
    formatPercent,
    uniqueValues,
    csvEscape

} from "./helpers.js";


/* ==========================================================
                    UI MANAGER
========================================================== */

export class UIManager {

    constructor() {

        this.$ = selector => document.querySelector(selector);

    }


    /* ======================================================
                    LOADING STATE
    ====================================================== */

    showLoading(show) {

        this.$("#loadingState")
            ?.classList.toggle("hidden", !show);

    }


    /* ======================================================
                    ERROR STATE
    ====================================================== */

    showError(message) {

        const errorBox = this.$("#errorState");

        if (!errorBox) return;

        errorBox.textContent = message;

        errorBox.classList.remove("hidden");

    }


    /* ======================================================
                    KPI STRIP
    ====================================================== */

    updateKPIs(stats) {

        console.log("Total Estimated Value:", stats.totalEstimatedValue);

        const container = this.$("#kpiStrip");

        if (!container) return;

        container.innerHTML = `

        <article class="kpi-card">

            <div class="kpi-icon">💡</div>

            <div>

                <div class="kpi-label">Total Ideas</div>

                <div class="kpi-value">${formatNumber(stats.totalIdeas)}</div>

            </div>

        </article>

        <article class="kpi-card">

            <div class="kpi-icon">✔</div>

            <div>

                <div class="kpi-label">POC Completed</div>

                <div class="kpi-value">${formatNumber(stats.completedIdeas)}</div>

            </div>

        </article>

        <article class="kpi-card">

            <div class="kpi-icon">⟳</div>

            <div>

                <div class="kpi-label">Work In Progress</div>

                <div class="kpi-value">${formatNumber(stats.wipIdeas)}</div>

            </div>

        </article>

        <article class="kpi-card">

            <div class="kpi-icon">€</div>

            <div>

                <div class="kpi-label">Estimated Value</div>

                <div class="kpi-value">${formatCurrency(stats.totalEstimatedValue)}</div>

            </div>

        </article>

        <article class="kpi-card">

            <div class="kpi-icon">◷</div>

            <div>

                <div class="kpi-label">Average Completion</div>

                <div class="kpi-value">${formatPercent(stats.averageCompletion)}</div>

            </div>

        </article>

        `;

        this.animateKPIValues();

    }
    
    /* ======================================================
                    KPI COUNT ANIMATION
    ====================================================== */

    animateKPIValues() {

        document

            .querySelectorAll(".kpi-value")

            .forEach(element => {

                const text = element.textContent;

                /* Skip compact currency values */

                if (text.includes("M") || text.includes("K")) {

                    return;

                }

                const target = Number(

                    text.replace(/[^\d]/g, "")

                );

                if (!Number.isFinite(target)) {

                    return;

                }

                const isPercent = text.includes("%");

                const isCurrency = text.includes("€");

                const duration = 1000;

                const start = performance.now();

                function animate(time) {

                    const progress = Math.min(

                        (time - start) / duration,

                        1

                    );

                    const current = Math.floor(

                        progress * target

                    );

                    let output = current.toLocaleString("en-IN");

                    if (isCurrency) {

                        output = "€" + output;

                    }

                    if (isPercent) {

                        output += "%";

                    }

                    element.textContent = output;

                    if (progress < 1) {

                        requestAnimationFrame(animate);

                    }

                }

                requestAnimationFrame(animate);

            });

    }


    /* ======================================================
                    FILTERS
    ====================================================== */

    populateFilters(ideas) {

        this.fillDropdown(

            "#teamFilter",

            uniqueValues(

                ideas.map(i => i.teamLead)

            )

        );

        this.fillDropdown(

            "#statusFilter",

            uniqueValues(

                ideas.map(i => i.status)

            )

        );

        this.fillDropdown(

            "#typeFilter",

            uniqueValues(

                ideas.map(i => i.ideaType)

            )

        );

    }


    fillDropdown(selector, values) {

        const select = this.$(selector);

        if (!select) return;

        const defaultOption = select.firstElementChild.outerHTML;

        select.innerHTML =

            defaultOption +

            values.map(value =>

                `<option value="${value}">${value}</option>`

            ).join("");

    }


    /* ======================================================
                    TEAM DRILLDOWN
    ====================================================== */

    updateDrilldown(team) {

        const panel = this.$("#drilldownPanel");

        if (!panel || !team) return;

        panel.innerHTML = `

            <div class="team-drilldown">

                <div class="team-header">

                    <h2>

                        Team Drill-Down :
                        <strong>${team.teamLead}</strong>

                        <span>

                            (${team.totalIdeas} Ideas)

                        </span>

                    </h2>

                </div>

                <div class="team-cards">

                    <!-- ==================================================
                                    STATUS
                    =================================================== -->

                    <div class="team-card">

                        <h3>Status Overview</h3>

                        <div id="teamStatusChart"></div>

                        <div class="status-summary">

                            <div class="status-row">

                                <div>

                                    <span class="status-color completed"></span>

                                    <span>POC Completed</span>

                                </div>

                                <div>

                                    <strong>${team.completedIdeas}</strong>

                                    <small>

                                        (${Math.round(
                                            (team.completedIdeas / team.totalIdeas) * 100
                                        )}%)

                                    </small>

                                </div>

                            </div>

                            <div class="status-row">

                                <div>

                                    <span class="status-color wip"></span>

                                    <span>WIP</span>

                                </div>

                                <div>

                                    <strong>${team.wipIdeas}</strong>

                                    <small>

                                        (${Math.round(
                                            (team.wipIdeas / team.totalIdeas) * 100
                                        )}%)

                                    </small>

                                </div>

                            </div>

                        </div>

                    </div>

                    <!-- ==================================================
                                    TOP TOPICS
                    =================================================== -->

                    <div class="team-card">

                        <h3>Top Topics</h3>

                        <div id="teamTopics"></div>

                    </div>

                    <!-- ==================================================
                                VALUE SUMMARY
                    =================================================== -->

                    <div class="team-card">

                        <h3>Value Created</h3>

                        <div id="teamValueSummary"></div>

                    </div>

                    <!-- ==================================================
                                VALUE CURVE
                    =================================================== -->

                    <div class="team-card">

                        <h3>Estimated Value Trend</h3>

                        <div id="teamValueCurve"></div>

                        <div class="chart-caption">

                            Ideas (sorted by estimated value)

                        </div>

                    </div>

                </div>

            </div>

        `;

        /* ======================================================
                        TEAM STATUS DONUT
        ====================================================== */

        const statusContainer = document.getElementById("teamStatusChart");

        if (statusContainer) {

            const statusChart = echarts.init(statusContainer);

            const total =
                team.completedIdeas +
                team.wipIdeas +
                team.holdIdeas;

            const wipPercent =
                total === 0
                    ? 0
                    : Math.round((team.wipIdeas / total) * 100);

            statusChart.setOption({

                tooltip: {

                    trigger: "item"

                },

                series: [

                    {

                        type: "pie",

                        radius: [

                            "60%",

                            "82%"

                        ],

                        center: [

                            "50%",

                            "50%"

                        ],

                        startAngle: 90,

                        avoidLabelOverlap: true,

                        label: {

                            show: false

                        },

                        labelLine: {

                            show: false

                        },

                        emphasis: {

                            scale: true

                        },

                        data: [

                            {

                                name: "Completed",

                                value: team.completedIdeas,

                                itemStyle: {

                                    color: "#4CAF50"

                                }

                            },

                            {

                                name: "WIP",

                                value: team.wipIdeas,

                                itemStyle: {

                                    color: "#2196F3"

                                }

                            },

                            {

                                name: "Hold",

                                value: team.holdIdeas,

                                itemStyle: {

                                    color: "#FFC107"

                                }

                            }

                        ]

                    }

                ],

                graphic: [

                    {

                        type: "text",

                        left: "center",

                        top: "42%",

                        style: {

                            text: `${wipPercent}%`,

                            fill: "#FFFFFF",

                            fontSize: 24,

                            fontWeight: "bold"

                        }

                    },

                    {

                        type: "text",

                        left: "center",

                        top: "58%",

                        style: {

                            text: "WIP",

                            fill: "#B0B0B0",

                            fontSize: 13

                        }

                    }

                ]

            });

            statusChart.resize();

        }

        /* ============================================
                    VALUE CURVE
        ============================================ */

        const curveChart = echarts.init(

            document.getElementById("teamValueCurve")

        );

        const sortedIdeas =

            [...team.ideas]

            .sort(

                (a,b)=>

                a.estimatedValue -

                b.estimatedValue

            );

        curveChart.setOption({

            grid:{

                left:40,

                right:20,

                top:20,

                bottom:30

            },

            tooltip:{

                trigger:"axis"

            },

            xAxis:{

                type:"category",

                data:sortedIdeas.map((_,i)=>i+1)

            },

            yAxis:{

                type:"value"

            },

            series:[

                {

                    type:"line",

                    smooth:true,

                    symbolSize:8,

                    data:sortedIdeas.map(

                        idea=>idea.estimatedValue

                    )

                }

            ]

        });

        /* ---------- TOPICS ---------- */

        document.getElementById("teamTopics").innerHTML = `

            <table class="mini-table">

                <thead>

                    <tr>

                        <th>Topic</th>

                        <th>Status</th>

                        <th>%</th>

                    </tr>

                </thead>

                <tbody>

                    ${team.ideas

                        .slice()

                        .sort((a,b)=>b.completion-a.completion)

                        .slice(0,2)

                        .map(idea=>`

                            <tr>

                                <td>${idea.topic}</td>

                                <td>${idea.status}</td>

                                <td>${idea.completion}%</td>

                            </tr>

                        `).join("")}

                </tbody>

            </table>

            <p class="more-topics">

                + ${Math.max(team.totalIdeas-2,0)} more ideas...

            </p>

        `;


        /* ---------- VALUE SUMMARY ---------- */

        document.getElementById("teamValueSummary").innerHTML = `

            <div class="metric-large">

                ${formatCurrency(team.totalEstimatedValue)}

            </div>

            <div class="metric-label">

                Total Estimated Value

            </div>

            <hr>

            <div class="metric-large">

                ${formatPercent(team.averageCompletion)}

            </div>

            <div class="metric-label">

                Average Completion

            </div>

            <hr>

            <div class="metric-large">

                ${formatCurrency(
                    team.totalEstimatedValue / (team.totalIdeas || 1)
                )}

            </div>

            <div class="metric-label">

                Average Value / Idea

            </div>

        `;

    }

    // /* ======================================================
    //                 IDEA TYPE DRILLDOWN
    // ====================================================== */

    // updateIdeaTypeDrilldown(ideaType) {

    //     const panel = document.getElementById("drilldownPanel");

    //     if (!ideaType) {

    //         panel.innerHTML = "";

    //         return;

    //     }

    //     panel.innerHTML = `

    //         <h2>

    //             Idea Type : ${ideaType.name}

    //             <span>(${ideaType.value} Ideas)</span>

    //         </h2>

    //         <table class="topic-table">

    //             <thead>

    //                 <tr>

    //                     <th>Topic</th>

    //                     <th>Team Lead</th>

    //                     <th>Status</th>

    //                     <th>Completion</th>

    //                     <th>Value (€)</th>

    //                 </tr>

    //             </thead>

    //             <tbody>

    //                 ${ideaType.items.map(idea => `

    //                     <tr>

    //                         <td>${idea.topic}</td>

    //                         <td>${idea.teamLead}</td>

    //                         <td>${idea.status}</td>

    //                         <td>${idea.completion}%</td>

    //                         <td>${formatCurrency(idea.estimatedValue)}</td>

    //                     </tr>

    //                 `).join("")}

    //             </tbody>

    //         </table>

    //     `;

    // }
    

    /* ======================================================
                        SHOW DETAILS MODAL
    ====================================================== */

    showModal(title, ideas) {

        const modal = this.$("#detailModal");

        const content = this.$("#modalContent");

        if (!modal || !content) return;

        content.innerHTML = `

            <h2>${title}</h2>

            <table class="topic-table">

                <thead>

                    <tr>

                        <th>Topic</th>
                        <th>Team Lead</th>
                        <th>Status</th>
                        <th>Completion</th>
                        <th>Value (€)</th>

                    </tr>

                </thead>

                <tbody>

                    ${ideas.map(idea => `

                        <tr>

                            <td>${idea.topic}</td>

                            <td>${idea.teamLead}</td>

                            <td>${idea.status}</td>

                            <td>${formatPercent(idea.completion)}</td>

                            <td>${formatCurrency(idea.estimatedValue)}</td>

                        </tr>

                    `).join("")}

                </tbody>

            </table>

        `;

        modal.classList.remove("hidden");

    }

    /* ======================================================
                        CLOSE MODAL
    ====================================================== */

    closeModal() {

        this.$("#detailModal")

            ?.classList.add("hidden");

    }

    /* ======================================================
                    SEARCH RESULTS
    ====================================================== */

    updateSearchResults(results, query) {

        const container = this.$("#searchResults");

        if (!container) return;

        if (!query) {

            container.classList.add("hidden");

            return;

        }

        container.innerHTML = results.length

            ? results.slice(0,8).map(result => `

                <div class="search-item">

                    <strong>

                        ${result.item.topic}

                    </strong>

                    <br>

                    ${result.item.teamLead}

                    •

                    ${result.item.owner}

                </div>

            `).join("")

            : "<p>No results found.</p>";

        container.classList.remove("hidden");

    }


    /* ======================================================
                    EXPORT CSV
    ====================================================== */

    exportCsv(ideas) {

        const headers = Object.keys(ideas[0] || {});

        const csv = [

            headers.join(","),

            ...ideas.map(

                idea =>

                    headers.map(

                        header =>

                            csvEscape(

                                idea[header]

                            )

                    ).join(",")

            )

        ].join("\n");

        const blob = new Blob(

            [csv],

            {

                type: "text/csv"

            }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "Sprint1_Dashboard.csv";

        link.click();

        URL.revokeObjectURL(url);

    }

}