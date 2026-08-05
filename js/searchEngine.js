/* ==========================================================
                    SEARCHABLE FIELDS
========================================================== */

const SEARCH_FIELDS = [

    "topic",

    "owner",

    "teamLead",

    "technology",

    "remarks"

];


/* ==========================================================
                    SEARCH ENGINE
========================================================== */

export class SearchEngine {

    /* ======================================================
                        SEARCH
    ====================================================== */

    search(ideas, query) {

        const keyword =

            query.trim().toLowerCase();

        if (!keyword) {

            return ideas.map(

                idea => ({

                    item: idea,

                    score: 0,

                    highlights: {}

                })

            );

        }

        return ideas

            .map(

                idea => this.scoreIdea(

                    idea,

                    keyword

                )

            )

            .filter(

                result =>

                    result.score > 0

            )

            .sort(

                (a, b) =>

                    b.score - a.score

            );

    }


    /* ======================================================
                    SCORE IDEA
    ====================================================== */

    scoreIdea(idea, keyword) {

        let score = 0;

        const highlights = {};

        SEARCH_FIELDS.forEach(

            (field, index) => {

                const text =

                    String(

                        idea[field] || ""

                    );

                const position =

                    text

                        .toLowerCase()

                        .indexOf(keyword);

                if (position === -1) {

                    return;

                }

                score +=

                    SEARCH_FIELDS.length - index;

                highlights[field] =

                    this.highlight(

                        text,

                        position,

                        keyword.length

                    );

            }

        );

        return {

            item: idea,

            score,

            highlights

        };

    }


    /* ======================================================
                    HIGHLIGHT MATCH
    ====================================================== */

    highlight(text, start, length) {

        return (

            text.slice(0, start) +

            "<mark>" +

            text.slice(start, start + length) +

            "</mark>" +

            text.slice(start + length)

        );

    }

}