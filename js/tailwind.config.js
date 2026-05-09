/**
 * Tailwind CSS Configuration
 * 一般社団法人 日本文化教育発信機構 — Design System Token
 *
 * このファイルは Tailwind CDN の読み込み後に実行される。
 * CDN は設定変更を検知して自動再処理する。
 */
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            /* ---- Color Tokens (Material Design 3 based) ---- */
            colors: {
                /* Primary — Deep Indigo / Aizome */
                "primary":                    "#021936",
                "on-primary":                 "#ffffff",
                "primary-container":          "#1a2e4c",
                "on-primary-container":       "#8396b9",
                "primary-fixed":              "#d6e3ff",
                "primary-fixed-dim":          "#b4c7ed",
                "on-primary-fixed":           "#051b39",
                "on-primary-fixed-variant":   "#344767",
                "inverse-primary":            "#b4c7ed",

                /* Secondary — Refined Gold / Kinpaku */
                "secondary":                  "#735b24",
                "on-secondary":               "#ffffff",
                "secondary-container":        "#fddc98",
                "on-secondary-container":     "#785f28",
                "secondary-fixed":            "#ffdf9e",
                "secondary-fixed-dim":        "#e3c381",
                "on-secondary-fixed":         "#261a00",
                "on-secondary-fixed-variant": "#59430e",

                /* Tertiary */
                "tertiary":                   "#735c00",
                "on-tertiary":                "#ffffff",
                "tertiary-container":         "#cca830",
                "on-tertiary-container":      "#4f3e00",
                "tertiary-fixed":             "#ffe088",
                "tertiary-fixed-dim":         "#e9c349",
                "on-tertiary-fixed":          "#241a00",
                "on-tertiary-fixed-variant":  "#574500",

                /* Error */
                "error":                      "#ba1a1a",
                "on-error":                   "#ffffff",
                "error-container":            "#ffdad6",
                "on-error-container":         "#93000a",

                /* Surface — Washi off-white */
                "surface":                    "#fbf9f4",
                "surface-dim":                "#dbdad5",
                "surface-bright":             "#fbf9f4",
                "surface-container-lowest":   "#ffffff",
                "surface-container-low":      "#f5f3ee",
                "surface-container":          "#f0eee9",
                "surface-container-high":     "#eae8e3",
                "surface-container-highest":  "#e4e2dd",
                "on-surface":                 "#1b1c19",
                "on-surface-variant":         "#44474e",
                "surface-variant":            "#e4e2dd",
                "surface-tint":               "#4c5f80",
                "inverse-surface":            "#30312e",
                "inverse-on-surface":         "#f2f1ec",

                /* Background */
                "background":                 "#fbf9f4",
                "on-background":              "#1b1c19",

                /* Outline */
                "outline":                    "#74777e",
                "outline-variant":            "#c4c6ce",
            },

            /* ---- Typography ---- */
            fontFamily: {
                "headline": ["Noto Serif JP", "serif"],
                "serif":    ["Noto Serif JP", "serif"],
                "body":     ["Noto Serif JP", "serif"],
                "sans":     ["Noto Serif JP", "serif"],
                "label":    ["Noto Serif JP", "serif"],
            },

            /* ---- Border Radius ---- */
            borderRadius: {
                "DEFAULT": "0.125rem",   /* 2px  — Heavy ink stamp feel */
                "lg":      "0.25rem",    /* 4px  */
                "xl":      "0.5rem",     /* 8px  */
                "full":    "0.75rem",    /* 12px */
            },

            /* ---- Spacing Extensions ---- */
            spacing: {
                "18": "4.5rem",
                "22": "5.5rem",
            },
        },
    },
};