/* ==========================================================
                        IMPORTS
========================================================== */

import { DATA_PATH } from "./constants.js";


/* ==========================================================
                    DATA SERVICE
========================================================== */

export class DataService {

    /* ======================================================
                    LOAD DATASET
    ====================================================== */

    async loadIdeas() {

        try {

            const response = await fetch(DATA_PATH);

            if (!response.ok) {

                throw new Error(
                    `Unable to load ${DATA_PATH}`
                );

            }

            const rows = await response.json();

            return this.normalizeRows(rows);

        }

        catch (error) {

            console.error(error);

            return [];

        }

    }


    /* ======================================================
                    NORMALIZE ALL ROWS
    ====================================================== */

    normalizeRows(rows) {

        return rows.map((row, index) => ({

            id:

                Number(row["SR No."]) ||

                index + 1,


            owner:

                this.text(row["Owner"]),

            teamLead:

                this.text(row["Team Lead"]),

            topic:

                this.text(row["Topic"]),

            status:

                this.status(

                    row["Current Status"]

                ),

            completion:

                this.number(

                    row["% Completion"]

                ),

            estimatedValue:

                this.number(

                    row["Exact Value in Euros"]

                ),

            ideaType:

                this.normalizeIdeaType(

                    row["Idea Type"]

                ),

            technology:

                this.text(

                    row["Technology"]

                ),

            pmte:

                this.text(

                    row["PMTE"]

                ),

            readiness:

                this.number(

                    row["Readiness"]

                ),

            customerInterest:

                this.number(

                    row["Customer Interest"]

                ),

            roi:

                this.number(

                    row["RoI"]

                ),

            remarks:

                this.text(

                    row["Remarks"]

                )

        }));

    }


    /* ======================================================
                    STATUS NORMALIZATION
    ====================================================== */

    status(value) {

        const text =

            this.text(value).toLowerCase();

        if (text.includes("completed")) {

            return "POC Completed";

        }

        if (text.includes("wip")) {

            return "WIP";

        }

        if (text.includes("progress")) {

            return "WIP";

        }

        if (text.includes("hold")) {

            return "Hold";

        }

        return "Not Started";

    }

    /* ======================================================
                    IDEA TYPE NORMALIZATION
    ====================================================== */

    normalizeIdeaType(value) {

        const type = this.text(value, "Others");

        const mapping = {

            "": "Others",

            "Product innovation": "Product Innovation",

            "AI powered CAD": "AI powered CAD",

            "AI powered CAE": "AI powered CAE",

            "Automation": "Automation",

            "Chatbot": "Chatbot",

            "Digital Validation": "Digital Validation",

            "Predictive Modelling": "Predictive Modelling",

            "New load case": "New Load Case",

            "New Method @MBRDI": "New Method",

            "Nx Automation": "NX Automation",

            "Co-Pilot Agent": "Co-Pilot Agent"

        };

        return mapping[type] || type;

    }

    /* ======================================================
                    TEXT HELPER
    ====================================================== */

    text(value, fallback = "") {

        if (value === null || value === undefined) {

            return fallback;

        }

        const cleaned = String(value).trim();

        return cleaned === "" ? fallback : cleaned;

    }


    /* ======================================================
                    NUMBER HELPER
    ====================================================== */

    number(value) {

        if (typeof value === "number") {

            return value;

        }

        const cleaned =

            String(value ?? "")

            .replace(/[€,%\s,]/g, "");

        const parsed = Number(cleaned);

        return Number.isFinite(parsed)

            ? parsed

            : 0;

    }

}