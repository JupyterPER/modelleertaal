/*
 * i18n.js - internationalisation for the Modelleertaal webapp.
 *
 * Provides (as globals):
 *   mt(key, ...args)   translate a key, {0}, {1}... are replaced by args
 *   mt_apply(root)     apply translations to all [data-i18n] elements
 *   mt_set_lang(lang)  switch language ('en', 'nl', 'sk'), persists in localStorage
 *   mt_lang            the active language code ('en' by default)
 *   mt_syntax          modelling-language syntax per language (see below)
 *   mt_translate_keywords(text, lang)
 *                      translate keywords in model text to a language
 *   mt_lang_of_file(fn)  language of a demo XML, from its filename prefix
 *   mt_model_counterpart(fn, lang)  filename of the same demo in another language
 *
 * The modelling-language keywords themselves are accepted in all
 * languages at the same time (see codemirror-mode-modelleertaal.js and
 * the parser in modelleertaal-app.browser.js). This file only deals with
 * the GUI texts and messages.
 *
 * To add a language: add a translations block, add the language to
 * mt_syntax (block tags, keywords, demo file prefix) and add demo XML
 * files with that prefix in modellen/. The demo dropdown, the syntax
 * highlighting, the keyword translation and saving a model all pick it
 * up from there.
 */
(function (global) {
    'use strict';

    var translations = {
        en: {
            // GUI
            language: "Language:",
            choose_model: "Choose model:",
            models_not_loaded: "models.js not loaded!",
            empty_model: "Empty model",
            or_colon: "or:",
            files_dots: "Files...",
            files_from_to: "Files from/to computer:",
            open_file: "Open file",
            save_as: "Save (download) as:",
            run: "RUN!",
            n_iterations: "Number of iterations =",
            add: "Add:",
            iterations_word: "iterations.",
            debugger: "Debugger:",
            next_line: "Next line",
            status: "Status:",
            model_rules: "Model rules:",
            start_values: "Start values:",
            vertical: "vertical:",
            horizontal: "horizontal:",
            plot: "Plot!",
            comment_modelrules: "//Model rules:",
            comment_startvalues: "//Start values:",
            table_placeholder: "A table will appear here...",
            more_options: "Click for more options...",
            reduce_points: "Reduce number of points in plot to at most: ",
            set_precision: "Set number of significant digits to: ",
            toggle_profile: "Toggle profile: more/fewer buttons",
            // help panel
            help_toggle: "Syntax help...",
            help_title: "Modelling language syntax",
            help_intro: "Keywords of the modelling language in English, Dutch and Slovak. All three keyword sets are accepted in every model, whatever the language of this page.",
            col_function: "Function",
            col_en: "English",
            col_nl: "Dutch",
            col_sk: "Slovak",
            kw_if: "if (condition)",
            kw_then: "then",
            kw_else: "else",
            kw_endif: "end if",
            kw_stop: "stop calculation",
            kw_print: "print variable",
            kw_assign: "assignment",
            kw_eq: "equal to (test)",
            kw_and: "and",
            kw_or: "or",
            kw_not: "not",
            kw_true: "true",
            kw_false: "false",
            kw_comment: "comment (to end of line)",
            kw_start_block: "start values block",
            kw_rules_block: "model rules block",
            kw_n: "number of iterations",
            // messages (used by modelleertaal-app.browser.js)
            var_not_defined: "Variable not defined: ",
            stopped_print: "Stopped:",
            fill_in_blank: "Fill in something instead of the dots ...",
            cannot_load_model: "Cannot load model {0}.\nDoes the model exist?\nOffline? Disable CORS protection",
            model_not_loaded_error: "Model not loaded! ERROR.",
            status_error: "Status: ERROR.",
            n_too_big: "N too big!",
            run_started: "Run started...",
            model_not_ok: "Model is not correct.",
            model_not_ok_alert: "Model is not correct: \n",
            var_not_in_start: "Model is not correct:\nVariable not defined in start values?\n",
            error_in_model: "Error in model.",
            done_after: "Done after {0} iterations.",
            debugger_in: "Debugger in iteration {0}",
            bool_true: "True",
            bool_false: "False",
            table_truncated: "... Table truncated. Click for more rows ...",
            back_to_single: "Back to single graph",
            plot_multiple: "Plot multiple graphs",
            axis_click_title: "Click on the axis to change the scale (autoscale on/off).",
            model_loaded_status: "Status: Model loaded.",
            model_loaded_graph: "Model loaded. No data. Press Run!",
            no_results_run: "No results. Press Run first!",
            not_impl_single: "Not implemented! This only works with a single graph"
        },
        nl: {
            // GUI
            language: "Taal:",
            choose_model: "Kies model:",
            models_not_loaded: "models.js niet geladen!",
            empty_model: "Leeg model",
            or_colon: "of:",
            files_dots: "Bestanden...",
            files_from_to: "Bestanden van/naar computer:",
            open_file: "Open bestand",
            save_as: "Sla op (download) als:",
            run: "RUN!",
            n_iterations: "Aantal iteraties =",
            add: "Voeg toe:",
            iterations_word: "iteraties.",
            debugger: "Debugger:",
            next_line: "Volgende regel",
            status: "Status:",
            model_rules: "Modelregels:",
            start_values: "Startwaarden:",
            vertical: "verticaal:",
            horizontal: "horizontaal:",
            plot: "Plot!",
            comment_modelrules: "//Modelregels:",
            comment_startvalues: "//Startwaarden:",
            table_placeholder: "Hier komt een tabel...",
            more_options: "Klik voor meer opties...",
            reduce_points: "Reduceer aantal punten in plot tot maximaal: ",
            set_precision: "Stel het aantal significante cijfers in op: ",
            toggle_profile: "Toggle profiel: Meer/minder knoppen",
            // help panel
            help_toggle: "Syntaxhulp...",
            help_title: "Syntax van de modelleertaal",
            help_intro: "Trefwoorden van de modelleertaal in het Engels, Nederlands en Slowaaks. Alle drie de trefwoordensets worden in elk model geaccepteerd, in welke taal deze pagina ook staat.",
            col_function: "Functie",
            col_en: "Engels",
            col_nl: "Nederlands",
            col_sk: "Slowaaks",
            kw_if: "als (voorwaarde)",
            kw_then: "dan",
            kw_else: "anders",
            kw_endif: "eind als",
            kw_stop: "stop berekening",
            kw_print: "print variabele",
            kw_assign: "toewijzing",
            kw_eq: "gelijk aan (test)",
            kw_and: "en",
            kw_or: "of",
            kw_not: "niet",
            kw_true: "waar",
            kw_false: "onwaar",
            kw_comment: "commentaar (tot regeleinde)",
            kw_start_block: "startwaarden blok",
            kw_rules_block: "modelregels blok",
            kw_n: "aantal iteraties",
            // messages
            var_not_defined: "Variabele niet gedefineerd: ",
            stopped_print: "Gestopt:",
            fill_in_blank: "Vul iets in in plaats van de puntjes ...",
            cannot_load_model: "Kan model {0} niet laden.\nBestaat het model?\nOffline? Zet CORS protection uit",
            model_not_loaded_error: "Model niet geladen! FOUT.",
            status_error: "Status: ERROR.",
            n_too_big: "N te groot!",
            run_started: "Run gestart...",
            model_not_ok: "Model niet in orde.",
            model_not_ok_alert: "Model niet in orde: \n",
            var_not_in_start: "Model niet in orde:\nVariabele niet gedefineerd in startwaarden?\n",
            error_in_model: "Fout in model.",
            done_after: "Klaar na {0} iteraties.",
            debugger_in: "Debugger in iteratie {0}",
            bool_true: "Waar",
            bool_false: "Onwaar",
            table_truncated: "... Tabel ingekort. Klik voor meer rijen ...",
            back_to_single: "Terug naar enkele grafiek",
            plot_multiple: "Plot meerdere grafieken",
            axis_click_title: "Klik op de as om de schaal te wijzigen (autoscale aan/uit).",
            model_loaded_status: "Status: Model geladen.",
            model_loaded_graph: "Model geladen. Geen data. Druk op Run!",
            no_results_run: "Geen resultaten. Druk eerst op Run!",
            not_impl_single: "Not Implemented! Dit werkt alleen met enkele grafiek"
        },
        sk: {
            // GUI
            language: "Jazyk:",
            choose_model: "Vyber model:",
            models_not_loaded: "models.js nenačítaný!",
            empty_model: "Prázdny model",
            or_colon: "alebo:",
            files_dots: "Súbory...",
            files_from_to: "Súbory z/do počítača:",
            open_file: "Otvoriť súbor",
            save_as: "Uložiť (stiahnuť) ako:",
            run: "SPUSTIŤ!",
            n_iterations: "Počet iterácií =",
            add: "Pridať:",
            iterations_word: "iterácií.",
            debugger: "Ladenie:",
            next_line: "Ďalší riadok",
            status: "Stav:",
            model_rules: "Modelové pravidlá:",
            start_values: "Startovacie hodnoty:",
            vertical: "vertikálne:",
            horizontal: "horizontálne:",
            plot: "Vykresli!",
            comment_modelrules: "//Modelové pravidlá:",
            comment_startvalues: "//Startovacie hodnoty:",
            table_placeholder: "Tu sa zobrazí tabuľka...",
            more_options: "Klikni pre viac možností...",
            reduce_points: "Zmenšiť počet bodov v grafe najviac na: ",
            set_precision: "Nastaviť počet významných číslic na: ",
            toggle_profile: "Prepnúť profil: viac/menej tlačidiel",
            // help panel
            help_toggle: "Pomoc so syntaxou...",
            help_title: "Syntax modelovacieho jazyka",
            help_intro: "Kľúčové slová modelovacieho jazyka v angličtine, holandčine a slovenčine. Všetky tri sady kľúčových slov sú akceptované v každom modeli, v akomkoľvek jazyku tejto stránky.",
            col_function: "Funkcia",
            col_en: "Anglicky",
            col_nl: "Holandsky",
            col_sk: "Slovensky",
            kw_if: "ak (podmienka)",
            kw_then: "potom",
            kw_else: "inak",
            kw_endif: "koniec ak",
            kw_stop: "zastaviť výpočet",
            kw_print: "vypísať premennú",
            kw_assign: "priradenie",
            kw_eq: "rovná sa (test)",
            kw_and: "a (aj)",
            kw_or: "alebo",
            kw_not: "nie",
            kw_true: "pravda",
            kw_false: "nepravda",
            kw_comment: "komentár (do konca riadku)",
            kw_start_block: "blok startovacích hodnôt",
            kw_rules_block: "blok modelových pravidiel",
            kw_n: "počet iterácií",
            // messages
            var_not_defined: "Premenná nie je definovaná: ",
            stopped_print: "Zastavené:",
            fill_in_blank: "Vyplň niečo namiesto bodiek ...",
            cannot_load_model: "Model {0} sa nedá načítať.\nExistuje model?\nOffline? Vypni CORS ochranu",
            model_not_loaded_error: "Model nenačítaný! CHYBA.",
            status_error: "Stav: CHYBA.",
            n_too_big: "N je príliš veľké!",
            run_started: "Spúšťam...",
            model_not_ok: "Model nie je v poriadku.",
            model_not_ok_alert: "Model nie je v poriadku: \n",
            var_not_in_start: "Model nie je v poriadku:\nPremenná nie je definovaná v startovacích hodnotách?\n",
            error_in_model: "Chyba v modeli.",
            done_after: "Hotovo po {0} iteráciách.",
            debugger_in: "Ladenie v iterácii {0}",
            bool_true: "Pravda",
            bool_false: "Nepravda",
            table_truncated: "... Tabuľka skrátená. Klikni pre viac riadkov ...",
            back_to_single: "Späť na jeden graf",
            plot_multiple: "Vykresli viac grafov",
            axis_click_title: "Klikni na os pre zmenu mierky (automatická mierka zap/vyp).",
            model_loaded_status: "Stav: Model načítaný.",
            model_loaded_graph: "Model načítaný. Žiadne dáta. Stlač SPUSTIŤ!",
            no_results_run: "Žiadne výsledky. Najprv stlač SPUSTIŤ!",
            not_impl_single: "Neimplementované! Funguje iba s jedným grafom"
        }
    };
    // English is the default language.
    global.mt_lang = 'en';
    try {
        var stored = global.localStorage && global.localStorage.getItem('mt_lang');
        if (stored && translations[stored]) global.mt_lang = stored;
    } catch (e) { /* localStorage may be unavailable */ }

    global.mt = function (key) {
        var lang = translations[global.mt_lang] ? global.mt_lang : 'en';
        var s = translations[lang][key];
        if (s === undefined) s = translations.en[key];
        if (s === undefined) return key;
        for (var i = 1; i < arguments.length; i++) {
            s = s.split('{' + (i - 1) + '}').join(String(arguments[i]));
        }
        return s;
    };

    global.mt_set_lang = function (lang) {
        if (!translations[lang]) lang = 'en';
        global.mt_lang = lang;
        try {
            if (global.localStorage) global.localStorage.setItem('mt_lang', lang);
        } catch (e) { /* ignore */ }
        if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.lang = lang;
        }
    };

    /*
     * Syntax of the modelling language, per language. This is the single
     * place to add a new language (see the header of this file).
     */
    global.mt_syntax = {
        // XML block tags written when saving a model
        block_tags: {
            nl: { rules: 'modelregels',   start: 'startwaarden' },
            en: { rules: 'modelrules',    start: 'startvalues' },
            sk: { rules: 'modelpravidla', start: 'starthodnoty' }
        },
        // modelling-language keywords. The canonical name (if, then, ...)
        // maps to the word in each language. All words are accepted by the
        // parser in every model, whatever the GUI language. '&&' is a
        // translation target only (it cannot be matched as a word).
        keywords: {
            if:    { en: 'if',     nl: 'als',     sk: 'ak' },
            then:  { en: 'then',   nl: 'dan',     sk: 'potom' },
            else:  { en: 'else',   nl: 'anders',  sk: 'inak' },
            endif: { en: 'endif',  nl: 'eindals', sk: 'koniecak' },
            stop:  { en: 'stop',   nl: 'stop',    sk: 'stop' },
            print: { en: 'print',  nl: 'print',   sk: 'print' },
            and:   { en: 'and',    nl: 'en',      sk: '&&' },
            or:    { en: 'or',     nl: 'of',      sk: 'alebo' },
            not:   { en: 'not',    nl: 'niet',    sk: 'nie' },
            true:  { en: 'true',   nl: 'waar',    sk: 'pravda' },
            false: { en: 'false',  nl: 'onwaar',  sk: 'nepravda' }
        },
        // demo XML files carry their language as a filename prefix
        // (en_foo.xml, sk_foo.xml); files without a prefix are Dutch
        file_prefixes: {
            en: 'en_',
            sk: 'sk_'
        },
        // demos that do not share a base filename across languages
        demo_counterparts: {
            'leeg.xml':       { en: 'en_empty.xml',    sk: 'sk_prazdny.xml' },
            'en_empty.xml':   { nl: 'leeg.xml',        sk: 'sk_prazdny.xml' },
            'sk_prazdny.xml': { nl: 'leeg.xml',        en: 'en_empty.xml' }
        }
    };

    function escapeRegExp(s) {
        return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // language of a demo file, derived from its filename prefix
    global.mt_lang_of_file = function (fn) {
        var prefixes = global.mt_syntax.file_prefixes;
        for (var lang in prefixes) {
            if (prefixes.hasOwnProperty(lang) && fn.indexOf(prefixes[lang]) === 0) return lang;
        }
        return 'nl';  // no prefix: Dutch (the original language)
    };

    // filename of the same demo in another language
    global.mt_model_counterpart = function (fn, lang) {
        var syntax = global.mt_syntax;
        var fixed = syntax.demo_counterparts[fn];
        if (fixed && fixed[lang]) return fixed[lang];
        var prefixes = syntax.file_prefixes;
        var base = fn;
        for (var l in prefixes) {
            if (prefixes.hasOwnProperty(l) && base.indexOf(prefixes[l]) === 0) {
                base = base.slice(prefixes[l].length);
                break;
            }
        }
        return (prefixes[lang] || '') + base;
    };

    // Translate modelling-language keywords in a block of model text to
    // `lang`. Keywords of any language are recognised (the parser accepts
    // them all), so mixed-language models work too. Comments are left
    // alone and the case of each matched word is preserved.
    global.mt_translate_keywords = function (text, lang) {
        var syntax = global.mt_syntax;
        if (!text || !syntax.keywords) return text;

        // one regex matching every keyword of every language (built once)
        if (!syntax._keyword_re) {
            var words = [];
            for (var key in syntax.keywords) {
                if (!syntax.keywords.hasOwnProperty(key)) continue;
                var row = syntax.keywords[key];
                for (var l in row) {
                    if (!row.hasOwnProperty(l)) continue;
                    var w = row[l];
                    if (/^[a-z]+$/i.test(w) && words.indexOf(w.toLowerCase()) === -1)
                        words.push(w.toLowerCase());
                }
            }
            words.sort(function (a, b) { return b.length - a.length; });
            syntax._keyword_re = new RegExp('\\b(' + words.map(escapeRegExp).join('|') + ')\\b', 'gi');
        }
        var re = syntax._keyword_re;
        var table = syntax.keywords;

        var translateWord = function (word) {
            var low = word.toLowerCase();
            var canon = null;
            for (var key in table) {
                if (!table.hasOwnProperty(key)) continue;
                var row = table[key];
                for (var l in row) {
                    if (row.hasOwnProperty(l) && row[l].toLowerCase() === low) {
                        canon = key;
                        break;
                    }
                }
                if (canon) break;
            }
            if (canon === null) return word;
            var target = table[canon][lang] || table[canon].en;
            if (target === undefined) return word;
            if (word === word.toUpperCase() && word.length > 1) return target.toUpperCase();
            if (word.charAt(0) === word.charAt(0).toUpperCase())
                return target.charAt(0).toUpperCase() + target.slice(1);
            return target;
        };

        // translate code only; comments ('... //... #... /*...*/) are kept
        var lines = String(text).split('\n');
        var inBlockComment = false;
        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            var done = '';
            if (inBlockComment) {
                var closeAt = line.indexOf('*/');
                if (closeAt === -1) continue;
                done = line.slice(0, closeAt + 2);
                line = line.slice(closeAt + 2);
                inBlockComment = false;
            }
            var cut = line.search(/['#]|\/\//);
            var blockAt = line.indexOf('/*');
            if (blockAt !== -1 && (cut === -1 || blockAt < cut)) cut = blockAt;
            var code = (cut === -1) ? line : line.slice(0, cut);
            var rest = (cut === -1) ? '' : line.slice(cut);
            if (rest.indexOf('/*') === 0 && rest.indexOf('*/', 2) === -1)
                inBlockComment = true;
            lines[i] = done + code.replace(re, translateWord) + rest;
        }
        return lines.join('\n');
    };

    // Apply translations to the DOM.
    // Uses data-i18n (textContent), data-i18n-value (input/textarea value),
    // data-i18n-title (title attribute).
    global.mt_apply = function (root) {
        if (typeof document === 'undefined') return;
        root = root || document;
        var els = root.querySelectorAll('[data-i18n],[data-i18n-value],[data-i18n-title]');
        for (var i = 0; i < els.length; i++) {
            var el = els[i];
            if (el.hasAttribute('data-i18n')) el.textContent = mt(el.getAttribute('data-i18n'));
            if (el.hasAttribute('data-i18n-value')) el.value = mt(el.getAttribute('data-i18n-value'));
            if (el.hasAttribute('data-i18n-title')) el.title = mt(el.getAttribute('data-i18n-title'));
        }
        if (document.documentElement) document.documentElement.lang = global.mt_lang;
    };

})(typeof window !== 'undefined' ? window : this);
