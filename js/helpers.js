/* ==========================================================
                    NUMBER FORMATTERS
========================================================== */

export function formatNumber(value) {

    return new Intl.NumberFormat("en-IN").format(

        Number(value) || 0

    );

}


export function formatCurrency(value) {

    value = Number(value) || 0;

    if (value >= 1000000) {

        return `€${(value / 1000000).toFixed(2)}M`;

    }

    if (value >= 1000) {

        return `€${(value / 1000).toFixed(1)}K`;

    }

    return `€${value.toLocaleString("en-IN")}`;

}


export function formatPercent(value) {

    return `${Math.round(Number(value) || 0)}%`;

}


/* ==========================================================
                        UTILITIES
========================================================== */

export function groupBy(items, key) {

    return items.reduce((map, item) => {

        const value = item[key];

        if (!map.has(value)) {

            map.set(value, []);

        }

        map.get(value).push(item);

        return map;

    }, new Map());

}


export function uniqueValues(values) {

    return [...new Set(values)]

        .filter(Boolean)

        .sort();

}


export function debounce(fn, delay = 250) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(

            () => fn(...args),

            delay

        );

    };

}


export function csvEscape(value) {

    return `"${String(value ?? "").replaceAll('"', '""')}"`;

}