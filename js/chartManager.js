/* ==========================================================
                        IMPORTS
========================================================== */

import { STATUS_COLORS } from "./constants.js";


/* ==========================================================
                    CHART MANAGER
========================================================== */

export class ChartManager {

    constructor() {

        this.charts = new Map();

        window.addEventListener(

            "resize",

            () => this.resizeCharts()

        );

    }


    /* ======================================================
                    CREATE / GET CHART
    ====================================================== */

    getChart(id) {

        if (!this.charts.has(id)) {

            const chart = echarts.init(

                document.getElementById(id)

            );

            this.charts.set(id, chart);

        }

        return this.charts.get(id);

    }


    /* ======================================================
                    COMMON SETTER
    ====================================================== */

    render(id, option, clickHandler = null) {

        const chart = this.getChart(id);

        chart.clear();

        chart.off("click");

        if (clickHandler) {

            chart.on("click", clickHandler);

        }

        chart.setOption(option,true);

    }


    /* ======================================================
                    STATUS DONUT
    ====================================================== */

    renderStatusChart(stats, clickHandler) {

        this.render(

            "statusChart",

            {

                tooltip: {

                    trigger: "item"

                },

                series: [

                    {

                        type: "pie",

                        radius: [

                            "55%",

                            "78%"

                        ],

                        data:

                            stats.statusDistribution.map(item => ({

                                value: item.value,

                                name: item.name,

                                itemStyle: {

                                    color:

                                        STATUS_COLORS[item.name] ||

                                        "#BDBDBD"

                                }

                            })),

                        label: {

                            color: "#ffffff"

                        }

                    }

                ]

            },

            clickHandler

        );

    }


    /* ======================================================
                        IDEA TYPE BAR
    ====================================================== */

    renderIdeaTypeChart(stats, clickHandler) {

        this.render(

            "typeChart",

            {

                grid: {

                    left: 120,

                    right: 20,

                    top: 20,

                    bottom: 30

                },

                tooltip: {

                    trigger: "axis",

                    axisPointer: {

                        type: "shadow"

                    }

                },

                xAxis: {

                    type: "value",

                    axisLabel: {

                        color: "#cccccc"

                    },

                    axisLine: {

                        show: false

                    },

                    axisTick: {

                        show: false

                    },

                    splitLine: {

                        show: false

                    }

                },

                yAxis: {

                    type: "category",

                    axisLabel: {

                        color: "#ffffff"

                    },

                    axisLine: {

                        show: false

                    },

                    axisTick: {

                        show: false

                    },

                    splitLine: {
                        show: false
                    },

                    data:

                        stats.ideaTypeDistribution

                            .map(item => item.name)

                            .reverse()

                },

                series: [

                    {

                        type: "bar",

                        data:

                            stats.ideaTypeDistribution

                                .map(item => item.value)

                                .reverse(),

                        barWidth: 14,

                        itemStyle: {

                            color: "#F5F5F5",

                            borderRadius: 4

                        },

                        emphasis: {

                            itemStyle: {

                                color: "#90CAF9"

                            }

                        },

                        label: {

                            show: true,

                            position: "right",

                            color: "#ffffff",

                            fontWeight: "bold"

                        },

                        animationDuration: 800

                    }

                ]

            },

            clickHandler

        );

    }

    /* ======================================================
                    TEAM LEAD BAR
    ====================================================== */

    renderTeamLeadChart(stats, clickHandler) {

        this.render(

            "teamChart",

            {

                grid: {

                    left: 60,

                    right: 20,

                    top: 40,

                    bottom: 70

                },

                xAxis: {

                    type: "category",

                    axisLabel: {

                        color: "#ffffff",

                        rotate: 20

                    },

                    data:

                        stats.teamLeadDistribution.map(

                            team => team.teamLead

                        )

                },

                yAxis: {

                    type: "value",

                    axisLabel: {

                        color: "#cccccc"

                    }

                },

                series: [

                    {

                        type: "bar",

                        data:

                            stats.teamLeadDistribution.map(

                                team => team.totalIdeas

                            ),

                        barWidth: 40,

                        itemStyle: {

                            color: "#F5F5F5",

                            borderRadius: [

                                5,

                                5,

                                0,

                                0

                            ]

                        },

                        label: {

                            show: true,

                            position: "top",

                            color: "#ffffff"

                        }

                    }

                ]

            },

            clickHandler

        );

    }


    /* ======================================================
                    SCATTER PLOT
    ====================================================== */

    renderScatterChart(ideas) {

        this.render(

            "scatterChart",

            {

                tooltip: {

                    formatter: params =>

                        `${params.data[3]}<br>${params.data[2]}`

                },

                xAxis: {

                    name: "Customer Interest",

                    min: 0,

                    max: 3,

                    axisLabel: {

                        color: "#cccccc"

                    }

                },

                yAxis: {

                    name: "Readiness",

                    min: 0,

                    max: 3,

                    axisLabel: {

                        color: "#cccccc"

                    }

                },

                series: [

                    {

                        type: "scatter",

                        symbolSize: data =>

                            Math.max(

                                12,

                                Math.sqrt(data[4]) / 20

                            ),

                        data:

                            ideas.map(idea => [

                                idea.customerInterest,

                                idea.readiness,

                                idea.status,

                                idea.topic,

                                idea.estimatedValue

                            ]),

                        itemStyle: {

                            color: "#F5F5F5"

                        }

                    }

                ]

            }

        );

    }


    /* ======================================================
                    RESIZE
    ====================================================== */

    resizeCharts() {

        this.charts.forEach(

            chart => chart.resize()

        );

    }

}