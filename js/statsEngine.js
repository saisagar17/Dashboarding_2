/* ==========================================================
                        IMPORTS
========================================================== */

import { groupBy } from "./helpers.js";


/* ==========================================================
                    STATS ENGINE
========================================================== */

export class StatsEngine {

    /* ======================================================
                    CALCULATE DASHBOARD STATS
    ====================================================== */

    calculate(ideas) {

        const totalIdeas = ideas.length;

        const completedIdeas = ideas.filter(
            idea => idea.status === "POC Completed"
        ).length;

        const wipIdeas = ideas.filter(
            idea => idea.status === "WIP"
        ).length;

        const holdIdeas = ideas.filter(
            idea => idea.status === "Hold"
        ).length;

        const totalEstimatedValue = ideas.reduce(
            (sum, idea) => sum + idea.estimatedValue,
            0
        );

        const averageCompletion =
            totalIdeas === 0
                ? 0
                : ideas.reduce(
                    (sum, idea) => sum + idea.completion,
                    0
                ) / totalIdeas;

        return {

            /* ================= KPIs ================= */

            totalIdeas,

            completedIdeas,

            wipIdeas,

            holdIdeas,

            totalEstimatedValue,

            averageCompletion,

            /* ================= DISTRIBUTIONS ================= */

            statusDistribution:
                this.createDistribution(
                    ideas,
                    "status"
                ),

            ideaTypeDistribution:
                this.createDistribution(
                    ideas,
                    "ideaType"
                ),

            technologyDistribution:
                this.createDistribution(
                    ideas,
                    "technology"
                ),

            pmteDistribution:
                this.createDistribution(
                    ideas,
                    "pmte"
                ),

            teamLeadDistribution:
                this.createTeamLeadDistribution(
                    ideas
                )

        };

    }


    /* ======================================================
                GENERIC DISTRIBUTION
    ====================================================== */

    createDistribution(ideas, field) {

        const distribution = [

            ...groupBy(
                ideas,
                field
            )

        ]

        .map(([name, items]) => ({

            name,

            value: items.length,

            items

        }))

        .sort(

            (a, b) =>

                b.value - a.value

        );


        /* ==========================================
                    TOP 8 IDEA TYPES
        =========================================== */

        if (field !== "ideaType") {

            return distribution;

        }

        const TOP_N = 8;

        if (distribution.length <= TOP_N) {

            return distribution;

        }

        const hasOthers = distribution.find(
            item => item.name === "Others"
        );

        const filtered = distribution.filter(
            item => item.name !== "Others"
        );

        const topIdeaTypes = filtered.slice(0, TOP_N);

        const remainingIdeaTypes = filtered.slice(TOP_N);

        const othersValue =

            (hasOthers ? hasOthers.value : 0) +

            remainingIdeaTypes.reduce(

                (sum, item) => sum + item.value,

                0

            );

        const othersItems = [

            ...(hasOthers ? hasOthers.items : []),

            ...remainingIdeaTypes.flatMap(

                item => item.items

            )

        ];

        if (othersValue > 0) {

            topIdeaTypes.push({

                name: "Others",

                value: othersValue,

                items: othersItems

            });

        }

        return topIdeaTypes;
    }


    /* ======================================================
                TEAM LEAD DISTRIBUTION
    ====================================================== */

    createTeamLeadDistribution(ideas) {

        return [

            ...groupBy(
                ideas,
                "teamLead"
            )

        ]

        .map(([teamLead, items]) => ({

            teamLead,

            totalIdeas: items.length,

            completedIdeas:
                items.filter(
                    idea => idea.status === "POC Completed"
                ).length,

            wipIdeas:
                items.filter(
                    idea => idea.status === "WIP"
                ).length,

            holdIdeas:
                items.filter(
                    idea => idea.status === "Hold"
                ).length,

            totalEstimatedValue:
                items.reduce(
                    (sum, idea) =>
                        sum + idea.estimatedValue,
                    0
                ),

            averageCompletion:
                items.reduce(
                    (sum, idea) =>
                        sum + idea.completion,
                    0
                ) / items.length,

            averageReadiness:
                items.reduce(
                    (sum, idea) =>
                        sum + idea.readiness,
                    0
                ) / items.length,

            averageCustomerInterest:
                items.reduce(
                    (sum, idea) =>
                        sum + idea.customerInterest,
                    0
                ) / items.length,

            ideas: items

        }))

        .sort(

            (a, b) =>

                b.totalIdeas - a.totalIdeas

        );

    }

}