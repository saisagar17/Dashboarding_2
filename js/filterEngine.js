/* ==========================================================
                        IMPORTS
========================================================== */

import { SearchEngine } from "./searchEngine.js";


/* ==========================================================
                    FILTER ENGINE
========================================================== */

export class FilterEngine {

    constructor() {

        this.searchEngine = new SearchEngine();

    }


    /* ======================================================
                    APPLY ALL FILTERS
    ====================================================== */

    apply(ideas, filters) {

        /* ---------------------------------------------
                    SEARCH FILTER
        ---------------------------------------------- */

        const searchedIdeas = this.searchEngine

            .search(

                ideas,

                filters.search

            )

            .map(result => result.item);


        /* ---------------------------------------------
                    DROPDOWN FILTERS
        ---------------------------------------------- */

        return searchedIdeas.filter(idea =>

            this.matchesTeam(idea, filters.team) &&

            this.matchesStatus(idea, filters.status) &&

            this.matchesIdeaType(idea, filters.ideaType)

        );

    }


    /* ======================================================
                    TEAM FILTER
    ====================================================== */

    matchesTeam(idea, selectedTeam) {

        if (!selectedTeam) {

            return true;

        }

        return idea.teamLead === selectedTeam;

    }


    /* ======================================================
                    STATUS FILTER
    ====================================================== */

    matchesStatus(idea, selectedStatus) {

        if (!selectedStatus) {

            return true;

        }

        return idea.status === selectedStatus;

    }


    /* ======================================================
                    IDEA TYPE FILTER
    ====================================================== */

    matchesIdeaType(idea, selectedIdeaType) {

        if (!selectedIdeaType) {

            return true;

        }

        return idea.ideaType === selectedIdeaType;

    }

}