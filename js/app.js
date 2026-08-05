/* ==========================================================
                        IMPORTS
========================================================== */

import { DataService } from "./dataService.js";
import { StatsEngine } from "./statsEngine.js";
import { FilterEngine } from "./filterEngine.js";
import { SearchEngine } from "./searchEngine.js";
import { ChartManager } from "./chartManager.js";
import { UIManager } from "./uiManager.js";

import { APP_CONFIG } from "./config.js";
import { debounce } from "./helpers.js";


/* ==========================================================
                    DASHBOARD APP
========================================================== */

class DashboardApp {

    constructor() {

        this.dataService = new DataService();

        this.statsEngine = new StatsEngine();

        this.filterEngine = new FilterEngine();

        this.searchEngine = new SearchEngine();

        this.chartManager = new ChartManager();

        this.uiManager = new UIManager();

        this.ideas = [];

        this.filteredIdeas = [];

        this.filters = {

            team: "",

            status: "",

            ideaType: "",

            search: ""

        };

    }


    /* ======================================================
                        START
    ====================================================== */

    async start() {

        try {

            this.bindEvents();
            document

            .getElementById("modalClose")

            ?.addEventListener(

                "click",

                () => this.uiManager.closeModal()

            );

            this.uiManager.showLoading(true);

            this.ideas = await this.dataService.loadIdeas();
            
            console.table(this.ideas.map(i => ({topic: i.topic,ideaType: i.ideaType})));

            console.log("Ideas Loaded:", this.ideas.length);

            this.uiManager.populateFilters(this.ideas);

            document.getElementById("lastRefresh").textContent =
                `Last Refresh : ${APP_CONFIG.refreshLabel}`;

            this.render();

        }

        catch (error) {

            console.error(error);

            this.uiManager.showError(error.message);

        }

        finally {

            this.uiManager.showLoading(false);

        }

    }


    /* ======================================================
                    EVENT LISTENERS
    ====================================================== */

    bindEvents() {

        document.getElementById("teamFilter")

            ?.addEventListener("change", e => {

                this.filters.team = e.target.value;

                this.render();

            });


        document.getElementById("statusFilter")

            ?.addEventListener("change", e => {

                this.filters.status = e.target.value;

                this.render();

            });


        document.getElementById("typeFilter")

            ?.addEventListener("change", e => {

                this.filters.ideaType = e.target.value;

                this.render();

            });


        document.getElementById("searchInput")

            ?.addEventListener(

                "input",

                debounce(e => {

                    this.filters.search = e.target.value;

                    this.render();

                }, 300)

            );


        document.getElementById("resetButton")

            ?.addEventListener("click", () => {

                this.resetFilters();

            });


        document.getElementById("exportButton")

            ?.addEventListener("click", () => {

                this.uiManager.exportCsv(this.filteredIdeas);

            });

    }


    /* ======================================================
                    RESET FILTERS
    ====================================================== */

    resetFilters() {

        this.filters = {

            team: "",

            status: "",

            ideaType: "",

            search: ""

        };

        document.getElementById("teamFilter").value = "";

        document.getElementById("statusFilter").value = "";

        document.getElementById("typeFilter").value = "";

        document.getElementById("searchInput").value = "";

        this.render();

    }


    /* ======================================================
                        RENDER
    ====================================================== */

    render() {

        this.filteredIdeas = this.filterEngine.apply(

            this.ideas,

            this.filters

        );


        const stats = this.statsEngine.calculate(

            this.filteredIdeas

        );

        console.table(stats.ideaTypeDistribution);

        /* ---------------- KPIs ---------------- */

        this.uiManager.updateKPIs(stats);


        /* ---------------- FILTERS ---------------- */

        this.uiManager.updateSearchResults(

            this.searchEngine.search(

                this.ideas,

                this.filters.search

            ),

            this.filters.search

        );


        /* ---------------- DRILLDOWN ---------------- */

        if (stats.teamLeadDistribution.length) {

            this.uiManager.updateDrilldown(

                stats.teamLeadDistribution[0]

            );

        }


        /* ---------------- CHARTS ---------------- */

        this.chartManager.renderStatusChart(

            stats,

            params => {

                this.filters.status =

                    this.filters.status === params.name

                        ? ""

                        : params.name;

                document.getElementById("statusFilter").value =
                    this.filters.status;

                this.render();

            }

        );

        console.table(stats.ideaTypeDistribution);
        // console.log(stats.ideaTypeDistribution.length);
        // console.log(option.series);

        this.chartManager.renderIdeaTypeChart(

            stats,

            params => {

                const selectedIdeaType =

                    stats.ideaTypeDistribution.find(

                        item => item.name === params.name

                    );

                // this.uiManager.updateIdeaTypeDrilldown(

                //     selectedIdeaType

                // );
                this.uiManager.showModal(

                    `Idea Type : ${selectedIdeaType.name}`,

                    selectedIdeaType.items

                );

            }

        );


        this.chartManager.renderTeamLeadChart(

            stats,

            params => {

                this.filters.team =

                    this.filters.team === params.name

                        ? ""

                        : params.name;

                document.getElementById("teamFilter").value =
                    this.filters.team;

                this.render();

            }

        );


        this.chartManager.renderScatterChart(

            this.filteredIdeas

        );


        /* ---------------- EMPTY STATE ---------------- */

        document

            .getElementById("emptyState")

            ?.classList.toggle(

                "hidden",

                this.filteredIdeas.length > 0

            );

    }

}


/* ==========================================================
                    START APP
========================================================== */

const app = new DashboardApp();

window.app = app;

app.start();