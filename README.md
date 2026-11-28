[bay_sf_independent_san_francisco_bay_area_local_news.html](https://github.com/user-attachments/files/35543593/bay_sf_independent_san_francisco_bay_area_local_news.html)
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bay.SF — Independent San Francisco &amp; Bay Area Local News</title>
    <meta name="description" content="Reader-supported local journalism covering San Francisco neighborhoods, transit, microclimates, tides, and civic life.">

    <!-- Open Graph & Social Share Metadata (place exported Canva banner at ./assets/bay-sf-masthead-banner.png) -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="Bay.SF — City Desk | Independent San Francisco Local News">
    <meta property="og:description" content="Independent reporting across all 49 square miles of San Francisco: transit, microclimates, tides, neighborhoods, and culture.">
    <meta property="og:url" content="https://khalilasjournal.github.io/bay-sf-news/">
    <meta property="og:image" content="https://khalilasjournal.github.io/bay-sf-news/assets/bay-sf-masthead-banner.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Bay.SF — City Desk">
    <meta name="twitter:description" content="Independent San Francisco &amp; Bay Area local reporting.">
    <meta name="twitter:image" content="https://khalilasjournal.github.io/bay-sf-news/assets/bay-sf-masthead-banner.png">

    <!-- Inline SVG Favicon -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230c2d48'/%3E%3Ctext x='11' y='44' font-family='Georgia, serif' font-weight='700' font-size='32' fill='%23fafaf9'%3EB%3C/text%3E%3Ccircle cx='47' cy='41' r='6' fill='%23d9480f'/%3E%3C/svg%3E">

    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com/3.4.17"></script>
    <!-- Google Fonts: Inter & Newsreader for authentic editorial journalism -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&display=swap" rel="stylesheet">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Newsreader', 'serif'],
                    },
                    colors: {
                        bay: {
                            50: '#f4f7f9',
                            100: '#e3ecf1',
                            500: '#0284c7',
                            700: '#0369a1',
                            900: '#0c2d48',
                        },
                        golden: {
                            500: '#d9480f',
                            600: '#c0392b',
                        }
                    }
                }
            }
        }
    </script>

    <style>
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
</head>
<body class="bg-stone-50 text-stone-900 font-sans antialiased selection:bg-golden-500 selection:text-white">

    <!-- Breaking News Ticker -->
    <div class="bg-stone-950 text-white border-b border-stone-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
            <div class="flex items-center gap-3 overflow-hidden">
                <span class="inline-flex items-center gap-1.5 bg-golden-500 text-white font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-[11px] shrink-0">
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    Live Alert
                </span>
                <p id="ticker-text" class="truncate font-medium text-stone-200 transition-opacity duration-300">
                    SF 1BR median asking rents hit $4,490/month as City Hall expands Tenant Right to Counsel by $3M; Ellis Act payouts rise 25%.
                </p>
            </div>
            <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="cycleTicker(-1)" aria-label="Previous alert" class="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button type="button" onclick="cycleTicker(1)" aria-label="Next alert" class="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>
            </div>
        </div>
    </div>

    <!-- Masthead & Navigation -->
    <header class="bg-white/95 backdrop-blur-sm border-b border-stone-200 sticky top-0 z-30 shadow-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Top Masthead Row -->
            <div class="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-stone-100">
                <div class="flex items-center justify-between">
                    <div>
                        <a href="#top" onclick="resetFilters(); return false;" class="flex items-baseline gap-2 group">
                            <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-bay-900 text-white font-serif font-bold text-lg tracking-tight shrink-0 shadow-xs">
                                B<span class="text-golden-500">.</span>
                            </span>
                            <span class="font-serif font-bold text-3xl sm:text-4xl tracking-tight text-stone-950">Bay<span class="text-golden-500">.</span>SF</span>
                            <span class="text-xs font-semibold uppercase tracking-widest text-stone-500 border-l border-stone-300 pl-2">City Desk</span>
                        </a>
                        <p id="current-date" class="text-xs text-stone-500 mt-1">San Francisco, California • Independent Local Reporting</p>
                    </div>
                    <!-- Mobile Tip CTA -->
                    <a href="#tip-section" class="sm:hidden inline-flex items-center gap-1.5 bg-stone-900 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-stone-800 transition">
                        Send a Tip
                    </a>
                </div>

                <!-- Search & Actions -->
                <div class="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
                    <div class="relative flex-1 sm:w-64 min-w-[180px]">
                        <input
                            type="text"
                            id="search-input"
                            oninput="handleSearch(this.value)"
                            placeholder="Search neighborhoods, transit..."
                            aria-label="Search stories, neighborhoods, or transit"
                            class="w-full pl-9 pr-3 py-2 text-sm bg-stone-100 border border-transparent focus:border-stone-300 focus:bg-white rounded-xl outline-none transition"
                        >
                        <svg class="w-4 h-4 text-stone-400 absolute left-3 top-2.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                    </div>
                    <a href="#tip-section" class="hidden sm:inline-flex items-center gap-2 bg-stone-900 hover:bg-golden-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition shadow-xs whitespace-nowrap">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        Submit News Tip
                    </a>
                    <button type="button" onclick="openS3Modal()" class="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl border border-stone-200 transition cursor-pointer whitespace-nowrap">
                        <svg class="w-4 h-4 text-bay-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/></svg>
                        <span>Hosting &amp; S3</span>
                    </button>
                    <a id="header-pages-link" href="https://khalilasjournal.github.io/bay-sf-news/" target="_blank" rel="noopener noreferrer" class="hidden xl:inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold px-3 py-2 rounded-xl border border-emerald-200 transition whitespace-nowrap">
                        <span>GitHub Pages</span>
                        <svg class="w-3.5 h-3.5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7m0 0v7m0-7L10 14M5 5v14h14"/></svg>
                    </a>
                    <a id="header-s3-link" href="http://bay-sf-local-news-2026.s3-website-us-west-1.amazonaws.com" target="_blank" rel="noopener noreferrer" class="hidden xl:inline-flex items-center gap-1.5 bg-bay-50 hover:bg-bay-100 text-bay-900 text-xs font-semibold px-3 py-2 rounded-xl border border-bay-100 transition whitespace-nowrap">
                        <span>S3 Site</span>
                        <svg class="w-3.5 h-3.5 text-bay-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7m0 0v7m0-7L10 14M5 5v14h14"/></svg>
                    </a>
                </div>
            </div>

            <!-- Category Filter Bar -->
            <nav aria-label="News Categories" class="py-3 flex items-center justify-between gap-4">
                <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    <button type="button" onclick="filterCategory('All')" data-category="All" class="category-btn active-cat px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-900 text-white cursor-pointer">
                        All Stories
                    </button>
                    <button type="button" onclick="filterCategory('City Hall & Budget')" data-category="City Hall & Budget" class="category-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200 cursor-pointer">
                        City Hall &amp; Budget
                    </button>
                    <button type="button" onclick="filterCategory('Small Business')" data-category="Small Business" class="category-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200 cursor-pointer">
                        Small Business
                    </button>
                    <button type="button" onclick="filterCategory('Housing & Shelter')" data-category="Housing & Shelter" class="category-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200 cursor-pointer">
                        Housing &amp; Shelter
                    </button>
                    <button type="button" onclick="filterCategory('Politics & Ethics')" data-category="Politics & Ethics" class="category-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200 cursor-pointer">
                        Politics &amp; Ethics
                    </button>
                </div>
                <span class="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 shrink-0">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    49 Sq. Mi. Edition
                </span>
            </nav>
        </div>
    </header>

    <!-- Main Editorial Content -->
    <main id="top" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">

            <!-- Left 8 Columns: Featured Story & Article Grid -->
            <div class="lg:col-span-8 space-y-8">

                <!-- Featured Lead Story Container -->
                <section id="featured-container" aria-label="Featured Story">
                    <!-- Populated via JS -->
                </section>

                <!-- Section Divider -->
                <div class="flex items-center justify-between border-b border-stone-200 pb-3">
                    <h2 id="feed-heading" class="font-serif font-bold text-2xl text-stone-900">Latest San Francisco Dispatches</h2>
                    <span id="article-count" class="text-xs font-medium text-stone-500 uppercase tracking-wider">Showing all stories</span>
                </div>

                <!-- News Grid -->
                <section id="articles-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Local News Articles">
                    <!-- Populated via JS -->
                </section>

                <!-- Empty Search State -->
                <div id="empty-state" class="hidden bg-white border border-stone-200 rounded-2xl p-10 text-center">
                    <p class="font-serif text-xl font-semibold text-stone-800">No dispatches matched your filter.</p>
                    <p class="text-sm text-stone-500 mt-1">Try clearing your search or switching back to all neighborhoods.</p>
                    <button type="button" onclick="resetFilters()" class="mt-4 px-4 py-2 bg-stone-900 text-white text-sm font-semibold rounded-xl hover:bg-stone-800 transition cursor-pointer">
                        Reset Filters
                    </button>
                </div>
            </div>

            <!-- Right 4 Columns: Microclimates, Transit Status & Tip Submission -->
            <aside class="lg:col-span-4 space-y-6">

                <!-- SF Microclimate Weather Widget -->
                <div class="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-bay-700">SF Microclimates</span>
                            <h3 class="font-serif font-bold text-lg text-stone-900">Bay Weather &amp; Tides</h3>
                        </div>
                        <span class="inline-flex items-center gap-1 text-xs font-medium text-stone-600 bg-stone-100 px-2.5 py-1 rounded-full">
                            Karl: Moderate
                        </span>
                    </div>

                    <!-- Microclimate Rows -->
                    <div class="space-y-2.5 text-sm">
                        <div class="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                            <div>
                                <span class="font-semibold text-stone-900">Outer Sunset / Ocean Beach</span>
                                <p class="text-xs text-stone-500">Coastal fog, WNW 14 mph</p>
                            </div>
                            <span class="font-bold text-base text-stone-800">55°F</span>
                        </div>
                        <div class="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                            <div>
                                <span class="font-semibold text-stone-900">Mission District / Potrero</span>
                                <p class="text-xs text-stone-500">Partly sunny, light breeze</p>
                            </div>
                            <span class="font-bold text-base text-golden-500">64°F</span>
                        </div>
                        <div class="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                            <div>
                                <span class="font-semibold text-stone-900">Financial District / Embarcadero</span>
                                <p class="text-xs text-stone-500">Filtered sun, bay mist</p>
                            </div>
                            <span class="font-bold text-base text-stone-800">60°F</span>
                        </div>
                    </div>

                    <!-- Golden Gate Tide Bar -->
                    <div class="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                        <span><strong>High Tide (Crissy Field):</strong> +5.8 ft at 2:15 PM</span>
                        <span class="text-bay-700 font-semibold">King Tide Watch</span>
                    </div>
                </div>

                <!-- Transit & Bridge Status Widget -->
                <div class="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-golden-500">Live Mobility</span>
                            <h3 class="font-serif font-bold text-lg text-stone-900">Transit &amp; Bridges</h3>
                        </div>
                        <button type="button" onclick="refreshTransit()" id="refresh-transit-btn" class="text-xs font-semibold text-stone-500 hover:text-stone-900 px-2.5 py-1 rounded-lg hover:bg-stone-100 transition cursor-pointer">
                            Refresh
                        </button>
                    </div>

                    <ul id="transit-list" class="space-y-3 text-sm">
                        <li class="flex items-start justify-between gap-2 pb-2.5 border-b border-stone-100">
                            <div>
                                <p class="font-semibold text-stone-900">Muni Metro (N-Judah / L-Taraval)</p>
                                <p class="text-xs text-stone-500">Normal headway (7–9 mins)</p>
                            </div>
                            <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 shrink-0">On Time</span>
                        </li>
                        <li class="flex items-start justify-between gap-2 pb-2.5 border-b border-stone-100">
                            <div>
                                <p class="font-semibold text-stone-900">BART Transbay Tube</p>
                                <p class="text-xs text-stone-500">15m residual delay Eastbound</p>
                            </div>
                            <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-100 text-amber-800 shrink-0">Advisory</span>
                        </li>
                        <li class="flex items-start justify-between gap-2 pb-2.5 border-b border-stone-100">
                            <div>
                                <p class="font-semibold text-stone-900">Bay Bridge (I-80 Westbound)</p>
                                <p class="text-xs text-stone-500">Metering lights on; 18m to downtown</p>
                            </div>
                            <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 shrink-0">Clear</span>
                        </li>
                        <li class="flex items-start justify-between gap-2">
                            <div>
                                <p class="font-semibold text-stone-900">Golden Gate Ferry (Sausalito)</p>
                                <p class="text-xs text-stone-500">All scheduled departures active</p>
                            </div>
                            <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 shrink-0">Active</span>
                        </li>
                    </ul>
                </div>

                <!-- Community Tip Submission Form -->
                <div id="tip-section" class="bg-bay-900 text-white rounded-2xl p-6 shadow-sm border border-bay-900">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-golden-500">Neighborhood Desk</span>
                    <h3 class="font-serif font-bold text-xl mt-1">Have a Local News Tip?</h3>
                    <p class="text-xs text-bay-100/90 mt-1.5 leading-relaxed">
                        Spotted a water main break, a beloved corner store closing, or news from City Hall? Share it directly with our SF reporters.
                    </p>

                    <form id="tip-form" onsubmit="submitNewsTip(event)" class="mt-4 space-y-3">
                        <div>
                            <label for="tip-neighborhood" class="block text-xs font-medium text-bay-100 mb-1">Neighborhood</label>
                            <select id="tip-neighborhood" required class="w-full bg-stone-900/70 border border-white/15 text-white text-sm rounded-xl px-3 py-2 outline-none focus:border-golden-500">
                                <option value="Mission District">Mission District</option>
                                <option value="Outer Sunset / Richmond">Outer Sunset / Richmond</option>
                                <option value="Chinatown / North Beach">Chinatown / North Beach</option>
                                <option value="SoMa / Tenderloin">SoMa / Tenderloin</option>
                                <option value="Castro / Noe Valley">Castro / Noe Valley</option>
                                <option value="Bayview / Dogpatch">Bayview / Dogpatch</option>
                                <option value="Civic Center / City Hall">Civic Center / City Hall</option>
                            </select>
                        </div>

                        <div>
                            <label for="tip-headline" class="block text-xs font-medium text-bay-100 mb-1">What's happening?</label>
                            <textarea id="tip-headline" rows="3" required placeholder="Describe what you saw, cross streets, and timing..." class="w-full bg-stone-900/70 border border-white/15 text-white text-sm rounded-xl px-3 py-2 outline-none focus:border-golden-500 placeholder:text-stone-400"></textarea>
                        </div>

                        <div>
                            <label for="tip-contact" class="block text-xs font-medium text-bay-100 mb-1">Email or Signal (Optional, kept confidential)</label>
                            <input type="text" id="tip-contact" placeholder="you@example.com" class="w-full bg-stone-900/70 border border-white/15 text-white text-sm rounded-xl px-3 py-2 outline-none focus:border-golden-500 placeholder:text-stone-400">
                        </div>

                        <button type="submit" class="w-full bg-golden-500 hover:bg-orange-600 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer">
                            Send Tip to Newsroom
                        </button>
                    </form>

                    <!-- Inline Confirmation Message Box (No alert()) -->
                    <div id="tip-confirmation" class="hidden mt-4 p-3.5 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-200 text-xs leading-relaxed">
                        <p class="font-bold text-white mb-0.5">Tip received by Bay.SF editors.</p>
                        <p id="tip-summary-text">Thank you for helping keep San Francisco informed.</p>
                    </div>
                </div>

            </aside>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-stone-200 mt-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
                <span class="font-serif font-bold text-2xl text-stone-950">Bay<span class="text-golden-500">.</span>SF</span>
                <p class="text-xs text-stone-500 mt-1 max-w-md">
                    Reader-supported local journalism covering all 49 square miles of San Francisco and the greater Bay Area.
                </p>
            </div>
            <div class="flex flex-wrap gap-4 text-xs font-medium text-stone-600 items-center">
                <a href="#tip-section" class="hover:text-stone-950">Submit a Tip</a>
                <span>•</span>
                <button type="button" onclick="openS3Modal()" class="hover:text-stone-950 cursor-pointer">GitHub Pages &amp; S3 Hosting</button>
                <span>•</span>
                <a id="footer-pages-link" href="https://khalilasjournal.github.io/bay-sf-news/" target="_blank" rel="noopener noreferrer" class="hover:text-stone-950 text-emerald-700 font-semibold">GitHub Pages URL</a>
                <span>•</span>
                <a id="footer-s3-link" href="http://bay-sf-local-news-2026.s3-website-us-west-1.amazonaws.com" target="_blank" rel="noopener noreferrer" class="hover:text-stone-950 text-bay-700 font-semibold">S3 Website Endpoint</a>
                <span>•</span>
                <button type="button" onclick="filterCategory('City Hall & Budget')" class="hover:text-stone-950 cursor-pointer">City Hall Desk</button>
                <span>•</span>
                <button type="button" onclick="filterCategory('Housing & Shelter')" class="hover:text-stone-950 cursor-pointer">Housing &amp; Renters</button>
                <span>•</span>
                <span class="text-stone-400">© 2026 Bay.SF Media</span>
            </div>
        </div>
    </footer>

    <!-- Full Article Reader Modal -->
    <div id="article-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" class="hidden fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center">
        <div class="bg-white border border-stone-200 rounded-3xl max-w-3xl w-full my-6 sm:my-10 overflow-hidden shadow-2xl">
            <!-- Modal Header -->
            <div class="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4 bg-stone-50/70">
                <div class="flex items-center gap-2 flex-wrap">
                    <span id="modal-category" class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-bay-100 text-bay-900"></span>
                    <span id="modal-neighborhood" class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-stone-200/80 text-stone-700"></span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" id="copy-link-btn" onclick="copyArticleLink()" class="px-3 py-1.5 text-xs font-semibold rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 transition cursor-pointer">
                        Copy Link
                    </button>
                    <button type="button" onclick="closeArticleModal()" aria-label="Close article" class="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-950 transition cursor-pointer">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
            </div>

            <!-- Modal Body -->
            <div class="p-6 sm:p-8 space-y-5">
                <h2 id="modal-title" class="font-serif font-bold text-2xl sm:text-3xl text-stone-950 leading-tight"></h2>

                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 border-b border-stone-100 pb-4">
                    <span id="modal-author" class="font-semibold text-stone-800"></span>
                    <span>•</span>
                    <span id="modal-date"></span>
                    <span>•</span>
                    <span id="modal-readtime" class="font-medium text-bay-700"></span>
                </div>

                <figure class="space-y-2">
                    <img id="modal-image" src="" alt="" class="w-full h-64 sm:h-80 object-cover rounded-2xl bg-stone-100">
                    <figcaption id="modal-caption" class="text-xs text-stone-500 italic"></figcaption>
                </figure>

                <div id="modal-content" class="space-y-4 text-stone-700 text-base sm:text-[17px] leading-relaxed font-sans"></div>

                <div class="pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
                    <span class="text-xs text-stone-500">Bay.SF City Desk • Independent Local Reporting</span>
                    <button type="button" onclick="closeArticleModal()" class="px-4 py-2 text-xs font-semibold rounded-xl bg-stone-900 hover:bg-golden-500 text-white transition cursor-pointer">
                        Back to Dispatches
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Hosting & S3 Deployment Modal -->
    <div id="s3-modal" role="dialog" aria-modal="true" aria-labelledby="s3-modal-title" class="hidden fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center">
        <div class="bg-white border border-stone-200 rounded-3xl max-w-3xl w-full my-6 sm:my-10 overflow-hidden shadow-2xl">
            <!-- Modal Header -->
            <div class="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4 bg-stone-50/70">
                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-bay-700">Static Deployment</span>
                    <h2 id="s3-modal-title" class="font-serif font-bold text-xl text-stone-950">GitHub Pages &amp; AWS S3 Hosting</h2>
                </div>
                <button type="button" onclick="closeS3Modal()" aria-label="Close hosting modal" class="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-950 transition cursor-pointer">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>

            <div class="p-6 sm:p-7 space-y-6">
                <!-- GitHub Pages (Free + Automatic HTTPS) Section -->
                <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Recommended Free Option</span>
                            <h3 class="font-serif font-bold text-lg text-stone-950">GitHub Pages (Automatic HTTPS)</h3>
                        </div>
                        <span class="inline-flex items-center text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full self-start sm:self-auto">
                            No Bucket Policy Needed
                        </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                        <div class="sm:col-span-6">
                            <label for="gh-username" class="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                                GitHub Username
                            </label>
                            <input
                                type="text"
                                id="gh-username"
                                value="khalilasjournal"
                                oninput="updateHostingPreview()"
                                placeholder="khalilasjournal"
                                class="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-200 rounded-xl text-stone-900 outline-none focus:border-emerald-700 transition"
                            >
                        </div>
                        <div class="sm:col-span-6">
                            <label for="gh-repo-name" class="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                                Repository Name
                            </label>
                            <input
                                type="text"
                                id="gh-repo-name"
                                value="bay-sf-news"
                                oninput="updateHostingPreview()"
                                placeholder="bay-sf-news"
                                class="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-200 rounded-xl text-stone-900 outline-none focus:border-emerald-700 transition"
                            >
                        </div>
                    </div>

                    <!-- Dynamic GitHub Pages URL Box -->
                    <div class="bg-white border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="min-w-0">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">GitHub Pages Live URL</p>
                            <a id="modal-gh-pages-link" href="https://khalilasjournal.github.io/bay-sf-news/" target="_blank" rel="noopener noreferrer" class="block text-xs sm:text-sm font-semibold text-stone-900 hover:text-emerald-700 truncate mt-0.5">
                                https://khalilasjournal.github.io/bay-sf-news/
                            </a>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <button type="button" onclick="copyGitHubPagesUrl()" id="copy-gh-url-btn" class="px-3 py-2 text-xs font-semibold rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 transition cursor-pointer">
                                Copy Pages URL
                            </button>
                            <a id="open-gh-pages-btn" href="https://khalilasjournal.github.io/bay-sf-news/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white transition">
                                <span>Open Pages Site</span>
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7m0 0v7m0-7L10 14M5 5v14h14"/></svg>
                            </a>
                        </div>
                    </div>

                    <div class="bg-white/90 border border-emerald-100 rounded-2xl p-4 space-y-2">
                        <h4 class="font-serif font-bold text-base text-stone-900">Quick GitHub Pages Setup</h4>
                        <ol class="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                            <li>Commit <code class="px-1.5 py-0.5 bg-stone-100 border border-stone-200 rounded-md text-xs">index.html</code> (and optional <code class="px-1.5 py-0.5 bg-stone-100 border border-stone-200 rounded-md text-xs">assets/</code>) to the <code class="px-1.5 py-0.5 bg-stone-100 border border-stone-200 rounded-md text-xs">main</code> branch of <code id="gh-setup-repo-code" class="px-1.5 py-0.5 bg-stone-100 border border-stone-200 rounded-md text-xs">bay-sf-news</code>.</li>
                            <li>Open repository <strong>Settings → Pages</strong>, set <strong>Source</strong> to <em>Deploy from a branch</em>, choose <strong>main</strong> and <strong>/(root)</strong>, and save.</li>
                        </ol>
                    </div>
                </div>

                <!-- Bucket Name & Region Controls + Policy JSON -->
                <div class="space-y-3">
                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                        <div class="sm:col-span-6">
                            <label for="s3-bucket-name" class="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                                Bucket Name
                            </label>
                            <input
                                type="text"
                                id="s3-bucket-name"
                                value="bay-sf-local-news-2026"
                                oninput="updateS3PolicyPreview()"
                                placeholder="bay-sf-local-news-2026"
                                class="w-full px-3 py-2 text-xs sm:text-sm bg-stone-100 border border-stone-200 rounded-xl text-stone-900 outline-none focus:border-bay-700 focus:bg-white transition"
                            >
                        </div>
                        <div class="sm:col-span-6">
                            <label for="s3-region-select" class="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                                AWS Region
                            </label>
                            <select
                                id="s3-region-select"
                                onchange="updateS3PolicyPreview()"
                                class="w-full px-3 py-2 text-xs sm:text-sm bg-stone-100 border border-stone-200 rounded-xl text-stone-900 outline-none focus:border-bay-700 focus:bg-white transition"
                            >
                                <option value="us-west-1" selected>US West (N. California) — us-west-1</option>
                                <option value="us-west-2">US West (Oregon) — us-west-2</option>
                                <option value="us-east-1">US East (N. Virginia) — us-east-1</option>
                                <option value="us-east-2">US East (Ohio) — us-east-2</option>
                                <option value="eu-west-1">Europe (Ireland) — eu-west-1</option>
                            </select>
                        </div>
                    </div>

                    <!-- Dynamic S3 Static Website Endpoint Box -->
                    <div class="bg-bay-50 border border-bay-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="min-w-0">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-bay-700">S3 Static Website Endpoint URL</p>
                            <a id="modal-s3-endpoint-link" href="http://bay-sf-local-news-2026.s3-website-us-west-1.amazonaws.com" target="_blank" rel="noopener noreferrer" class="block text-xs sm:text-sm font-semibold text-stone-900 hover:text-bay-700 truncate mt-0.5">
                                http://bay-sf-local-news-2026.s3-website-us-west-1.amazonaws.com
                            </a>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <button type="button" onclick="copyS3EndpointUrl()" id="copy-s3-url-btn" class="px-3 py-2 text-xs font-semibold rounded-xl bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 transition cursor-pointer">
                                Copy Website URL
                            </button>
                            <a id="open-s3-website-btn" href="http://bay-sf-local-news-2026.s3-website-us-west-1.amazonaws.com" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-bay-700 hover:bg-bay-900 text-white transition">
                                <span>Open S3 Website Link</span>
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7m0 0v7m0-7L10 14M5 5v14h14"/></svg>
                            </a>
                        </div>
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-1">
                        <span class="text-xs font-bold uppercase tracking-wider text-stone-700">Bucket Policy JSON</span>
                        <button type="button" onclick="copyS3Policy()" id="copy-s3-btn" class="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-stone-900 hover:bg-golden-500 text-white transition cursor-pointer shrink-0">
                            Copy Policy
                        </button>
                    </div>

                    <pre class="bg-stone-950 text-stone-100 p-4 sm:p-5 rounded-2xl text-xs sm:text-sm overflow-x-auto leading-relaxed border border-stone-800"><code id="s3-policy-code">{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::bay-sf-local-news-2026/*"
  }]
}</code></pre>
                </div>

                <!-- Step-by-Step S3 Hosting Guide -->
                <div class="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-3">
                    <h3 class="font-serif font-bold text-lg text-stone-900">Step-by-Step S3 Static Website Setup</h3>
                    <ol class="list-decimal list-inside space-y-2 text-sm text-stone-700 leading-relaxed">
                        <li><strong class="text-stone-900">Create Bucket:</strong> Open the Amazon S3 console, create a bucket, and adjust <em>Block public access</em> settings as required for public static site read access.</li>
                        <li><strong class="text-stone-900">Enable Static Website Hosting:</strong> Go to <strong>Properties</strong> → scroll to <strong>Static website hosting</strong> → click <strong>Edit</strong> → select <strong>Enable</strong>, and set <code class="px-1.5 py-0.5 bg-white border border-stone-200 rounded-md text-xs">index.html</code> as the Index document.</li>
                        <li><strong class="text-stone-900">Apply Bucket Policy:</strong> Navigate to <strong>Permissions</strong> → <strong>Bucket policy</strong> → click <strong>Edit</strong>, paste the JSON policy above with your bucket name, and save changes.</li>
                        <li><strong class="text-stone-900">Upload &amp; Launch:</strong> Upload <code class="px-1.5 py-0.5 bg-white border border-stone-200 rounded-md text-xs">index.html</code> to the bucket root and open the <strong>Bucket website endpoint</strong> URL listed under <em>Static website hosting</em>.</li>
                    </ol>
                </div>
            </div>
        </div>
    </div>

    <!-- JavaScript Application Logic -->
    <script>
        // San Francisco Local Journalism Dispatches
        const newsArticles = [
            {
                id: 1,
                featured: true,
                category: "City Hall & Budget",
                neighborhood: "Civic Center & Citywide",
                slug: "/mayor-lurie-communications-machine-budget-cuts-sf-rents",
                seoTitle: "Mayor Lurie's PR Machine vs. SF Budget Cuts & Rents",
                metaDescription: "While SF faces $100M in personnel cuts and $4,490 1BR rents, Mayor Lurie has spent $1.22M of his own wealth on PR consultants.",
                tags: ["Daniel Lurie", "San Francisco Budget", "City Hall", "Rent Emergency", "Public Records"],
                pullQuote: "While City Hall ordered $100 million in personnel cuts and median one-bedroom rents climbed past $4,490, Mayor Daniel Lurie poured $1.22 million of his personal fortune into outside PR consultants alongside a dedicated social media staff. Here is what public records actually show about the cost of City Hall's image—and what renters can do right now.",
                title: "Inside Mayor Daniel Lurie's Communications Machine as City Hall Orders Cuts and Rents Spike",
                summary: "While public payrolls faced $100 million in belt-tightening and working families navigated a declared rent emergency, Mayor Lurie paired a dedicated City Hall social media staff with $1.22 million in personally funded PR consultants.",
                author: "BayDotSF Editorial Team",
                date: "November 27, 2026",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=1200&q=80",
                caption: "San Francisco City Hall dome rises above Civic Center Plaza as budget cuts and rent spikes squeeze working residents.",
                intro: "Scroll through San Francisco's social feeds on any given week and Mayor Daniel Lurie is everywhere—filming food stops, greeting influencers, and narrating City Hall updates in crisp vertical video. At the same time, city workers have faced layoff notices to close an $877 million budget deficit (ABC7 News Bay Area / YouTube, March 3, 2026), and San Francisco renters have absorbed a 25.6% year-over-year jump in median asking rents (SF.gov, Sept. 10, 2026).",
                receipts: [
                    {
                        label: "The City Hall communications team",
                        text: "Lurie's taxpayer-funded communications staff—part of an $11.6 million overall Mayor's Office city budget (SF Standard, Aug. 1, 2025)—includes Deputy Communications Director Annie Gabillet, Communications and Digital Assistant Haakon Black, and social media staffer Sophia Robles-Mendoza (Mission Local, Jan. 3, 2025; KQED, July 21, 2025; LegiStorm). While viral estimates of a $1.5 million digital budget and specific six-figure salaries for individual staffers are not confirmed in public payroll databases, public filings do document a massive parallel spend outside city coffers."
                    },
                    {
                        label: "$1.22 million in personal PR spending",
                        text: "Since taking office, Lurie has spent $1.22 million of his own wealth on private political and PR consultants (SF Standard, July 31, 2026), including $362,500 to Szabo & Associates—whose principal coordinates media inquiries and supplies video clips—and $201,352 to Tyler Law's firm (SF Standard, Oct. 28, 2026)."
                    },
                    {
                        label: "$100 million in personnel cuts",
                        text: "On March 3, 2026, the Mayor's Budget Office directed department heads to cut $100 million in personnel spending—equating to at least 500 budgeted positions across the general fund (ABC7 News Bay Area / YouTube, March 3, 2026; SF Standard, March 2, 2026). On April 6, 2026, the city issued layoff notices to 127 city workers (KTVU, April 6, 2026) before Lurie later negotiated a labor agreement promising no further layoffs through mid-2029 (SF Standard, Sept. 15, 2026)."
                    },
                    {
                        label: "Rent emergency vs. market reality",
                        text: "On September 10, 2026, Lurie declared a \"rent emergency\" and unveiled a $30 million+ legislative package (SF.gov, Sept. 10, 2026). By October 2026, median asking rents in San Francisco reached $4,490/month for one-bedrooms and $6,249/month for two-bedrooms (RentReboot, Oct. 15, 2026)."
                    }
                ],
                accountability: "Self-funding private PR consultants while overseeing a tight public budget blurs the line between official municipal communication and permanent political campaigning. At the same time, The San Francisco Standard reported on September 1, 2026, that Lurie's office failed to produce work text messages in response to public records requests where other city departments complied (SF Standard, Sept. 1, 2026). For families staring down $4,490 one-bedroom rents and city workers who weathered April layoff notices, polished vertical videos are no substitute for transparent books and immediate relief.",
                actionBoxTitle: "Neighbor Action Box: Rental Assistance & Eviction Defense",
                actionBoxItems: [
                    {
                        label: "Emergency Rental Assistance (SF ERAP)",
                        text: "Residents 18+ at or below 50% Area Median Income facing past-due rent or move-in costs can apply at sf.gov/renthelp or call (415) 653-5744 (help@sferap.org)."
                    },
                    {
                        label: "Eviction Defense (5-Court-Day Clock)",
                        text: "If you receive court eviction papers (Unlawful Detainer), you have only 5 court days to respond (SF.gov). Contact the Eviction Defense Collaborative at (415) 659-9184 (legal@evictiondefense.org) or walk in at 976 Mission St., 1st Floor (Mon, Tue, Wed, Fri: 10:00–11:30 am & 1:00–2:30 pm) (SF.gov Rent Relief Resources)."
                    },
                    {
                        label: "Expanded Tenant Legal Counsel",
                        text: "On November 19, 2026, the city added $3 million to expand full-scope Tenant Right to Counsel representation for roughly 400 additional households (SF.gov, Nov. 19, 2026). Free neighborhood counseling is also available through the Housing Rights Committee (415-703-8644, 11 Grove St.) and Mission Action (415-282-6209, 938 Valencia St.) (SF.gov Tenant and Landlord Resources)."
                    }
                ]
            },
            {
                id: 2,
                featured: false,
                category: "Small Business",
                neighborhood: "Union Square",
                slug: "/al-pastor-papi-december-31-closure-commercial-rent-hike",
                seoTitle: "Al Pastor Papi Closing Dec. 31 After $25K Rent Hike",
                metaDescription: "Union Square's Al Pastor Papi closes Dec. 31 after a $25,000/month lease offer, exposing the limits of SF's pop-up program.",
                tags: ["Al Pastor Papi", "Union Square", "Small Business", "Vacant to Vibrant", "Commercial Rent"],
                pullQuote: "Al Pastor Papi drew City Hall cameras when it opened in Union Square, but a $25,000-a-month triple-net lease offer is forcing its doors shut on December 31. Pop-up ribbon cuttings can't save neighborhood kitchens when San Francisco offers zero commercial rent control.",
                title: "Al Pastor Papi Faces Dec. 31 Closure After $25,000 Rent Hike, Exposing Limits of City Hall Pop-Up Promo",
                summary: "Celebrated on City Hall social feeds when it opened near Union Square, the local Mexican grill is shutting down at year's end after a building sale tripled its rent.",
                author: "BayDotSF Editorial Team",
                date: "November 27, 2026",
                readTime: "4 min read",
                image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
                caption: "Local kitchens brought foot traffic back to 232 O'Farrell St. near Union Square before a $25,000/month lease offer forced a Dec. 31 closure.",
                intro: "Chef Miguel Escobedo's Al Pastor Papi at 232 O'Farrell Street was supposed to be a centerpiece of downtown San Francisco's neighborhood revival—a homegrown kitchen bringing foot traffic back to Union Square. Instead, Escobedo is preparing to close the storefront on December 31, 2026, after the building sold and the new owners offered a $25,000-a-month triple-net lease (NBC Bay Area / YouTube, Sept. 18, 2026; 48 Hills, Sept. 17, 2026).",
                receipts: [
                    {
                        label: "The pop-up structure",
                        text: "Al Pastor Papi opened in July 2025 as a 1.5-year temporary pop-up through San Francisco's Vacant to Vibrant program, paying 10% of sales under an initiative administered by SF New Deal alongside the Mayor's Office of Economic and Workforce Development (SF.gov, April 21, 2025; NBC Bay Area / YouTube, Sept. 18, 2026)."
                    },
                    {
                        label: "The rent triple-jump",
                        text: "When the property changed hands, the new landlord proposed a $25,000/month triple-net lease—roughly triple what Escobedo had been paying—making it impossible to stay once the subsidized pop-up term expires on December 31 (KRON4 / YouTube, Sept. 24, 2026; Hoodline, Sept. 24, 2026)."
                    },
                    {
                        label: "City Hall's spotlight vs. follow-through",
                        text: "Mayor Daniel Lurie promoted Al Pastor Papi on social media during its Union Square run, just as he filmed high-profile appearances with viral streamer IShowSpeed at City Hall in September 2025 (SF Standard, Sept. 25, 2025) and at Jollibee's 934 Market St. ribbon-cutting in July 2026 (SFGATE, July 31, 2026), while corporate chains like Chagee secured space on City Center's leasing roster (Nob Hill Compass, Nov. 12, 2026). While SF New Deal told NBC Bay Area it is actively working with Escobedo to explore options beyond the pop-up term (NBC Bay Area / YouTube, Sept. 18, 2026), no city policy can block a commercial landlord from tripling rent at lease renewal."
                    }
                ],
                accountability: "San Francisco small businesses have no citywide commercial rent control or eviction protection against market-rate rent hikes when a lease expires; the city's pandemic-era commercial eviction moratorium applied only to missed rent between March 2020 and September 2021 (SF.gov). Without long-term lease protections or permanent affordability covenants, temporary pop-up programs risk turning local chefs into short-term foot-traffic generators who get priced out the moment a block becomes marketable again.",
                actionBoxTitle: "Neighbor Action Box: Small Business Lease & Relocation Help",
                actionBoxItems: [
                    {
                        label: "Office of Small Business (OSB)",
                        text: "Visit City Hall, Room 140 (1 Dr. Carlton B. Goodlett Place), call (415) 554-6134, or email sfosb@sfgov.org for free one-on-one help from a Commercial Leasing Specialist to negotiate renewals or find new space (SF.gov Office of Small Business; Find a Commercial Location)."
                    },
                    {
                        label: "Legacy Business Rent Stabilization Grants",
                        text: "Businesses on the Legacy Business Registry (generally 30+ years in SF, or 20+ years at high displacement risk) can qualify for grants paid to landlords who sign long-term leases, requiring at least 50% of the grant to offset tenant rent (SF.gov, Aug. 24, 2026)."
                    },
                    {
                        label: "Free Legal & Mediation Support",
                        text: "Contact Legal Services for Entrepreneurs at (415) 543-9444 ext. 217 (lse@lccrsf.org) or the SF Bar Association Conflict Intervention Service at (415) 782-8940 (cis@sfbar.org) (SF.gov)."
                    }
                ]
            },
            {
                id: 3,
                featured: false,
                category: "Housing & Shelter",
                neighborhood: "Tenderloin, Mission & Citywide",
                slug: "/sf-shelter-closures-1500-bed-pledge-family-homelessness-2026",
                seoTitle: "SF Shelter Closures & 34% Surge in Family Homelessness",
                metaDescription: "Mayor Lurie dropped his 1,500-bed pledge as adult shelter capacity fell by 242 net beds and family homelessness rose 34% in 2026.",
                tags: ["Homelessness", "Shelter Beds", "Family Homelessness", "2026 PIT Count", "Proposition C"],
                pullQuote: "San Francisco's tent count hit a record low of 115 in May 2026, but the city's own Point-in-Time Count shows family homelessness surged 34% in two years to 1,474 parents and children. Meanwhile, shelter closures left general adult shelter capacity down 242 net beds by November.",
                title: "Behind the Record-Low Tent Count: Net Adult Shelter Losses and a 34% Surge in Homeless Family Members",
                summary: "Mayor Lurie scrapped his campaign pledge of 1,500 shelter beds in six months, and while street sweeps lowered tent counts, 465 San Francisco families were counted homeless in 2026.",
                author: "BayDotSF Editorial Team",
                date: "November 27, 2026",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80",
                caption: "San Francisco's 2026 Point-in-Time Count documented 465 homeless families and 1,474 family members even as street tent counts dropped.",
                intro: "Mayor Daniel Lurie has pointed to dropping tent counts—and hosted high-profile events from Pokémon Worlds at Moscone Center (Polkastarter, Nov. 20, 2026) to Train concerts on a cable car and Haight Street (The Honey POP, Aug. 31, 2026)—as proof San Francisco is turning a corner. Yet the city's own 2026 Point-in-Time (PIT) Count, finalized in November 2026, reveals a starker reality for families and unhoused adults (SF.gov 2026 PIT Report, Nov. 5, 2026).",
                receipts: [
                    {
                        label: "The 1,500-bed pledge abandoned",
                        text: "During his 2024 campaign, Lurie promised 1,500 new shelter beds in six months (KTVU FOX 2, Oct. 7, 2024). After 400 beds opened by July 2025—more than the 160-bed figure cited in some viral clips—Lurie's health and human services chief Kunal Modi announced the administration was dropping the 1,500-bed target (KQED, July 8, 2025; SF Standard, July 8, 2025)."
                    },
                    {
                        label: "Net adult shelter capacity shrank",
                        text: "Even as the city added +424 clinical treatment, recovery, and stabilization beds, simultaneous closures—including the Adante (85 rooms), Monarch (96 rooms), and the scheduled March 2027 closure of 711 Post St. (280 beds)—left general adult shelter capacity at -242 net beds by November 2026 (Mission Local, April 6, 2026; SF Standard, Nov. 20, 2026)."
                    },
                    {
                        label: "Tents down, family homelessness up",
                        text: "Department of Emergency Management counts recorded a record-low 115 tents and structures in May 2026 (SF.gov, June 9, 2026), and overall unsheltered homelessness fell 22% to 3,400 (SF.gov May 12, 2026). However, family homelessness jumped 15%—from 405 families in 2024 to 465 families in 2026—and people in families surged 34%, from 1,103 to 1,474. Roughly 74% of families were sheltered, while 120 unsheltered families (384 people) were largely living in vehicles (SF.gov 2026 PIT Report, Nov. 5, 2026)."
                    }
                ],
                accountability: "Clearing tents and towing RVs changes what is visible on the sidewalk, not the underlying shortage of stable housing. Homeless advocates noted that Lurie's 2025 budget shifted Proposition C funds originally earmarked for family and youth housing toward single-adult shelter (KQED, July 8, 2025), and UCSF researcher Margot Kushel warned that cutting traditional shelter beds while waitlists exceed 650 people lengthens waits for unhoused residents without substance-use disorders (SF Standard, Nov. 20, 2026).",
                actionBoxTitle: "Neighbor Action Box: Family & Adult Shelter Access",
                actionBoxItems: [
                    {
                        label: "Families with Minor Children or Pregnant Residents",
                        text: "Contact Compass Family Services at 37 Grove St. (415-644-0504; 14-day urgent hotel vouchers at 415-340-0572), Catholic Charities Mission at 2871 Mission St. (415-972-1301, walk-in 9:00–11:30 am & 12:30–4:00 pm), or Catholic Charities Bayview at 1641 La Salle Ave. (415-430-6320) (SF.gov Family Resource Card PDF)."
                    },
                    {
                        label: "Adult Shelter Waitlist (18+)",
                        text: "Register online at sf.gov/sign-adult-shelter-san-francisco or call (628) 652-8000 (Mon–Fri, 9:00 am–5:00 pm)."
                    },
                    {
                        label: "Walk-Up Overnight Shelter",
                        text: "Line up at Dolores Shelter Program, 1050 South Van Ness Ave., starting at 5:30 pm daily for first-come, first-served overnight beds (SF.gov Adult Resource Card Nov. 2026 PDF)."
                    }
                ]
            },
            {
                id: 4,
                featured: false,
                category: "Politics & Ethics",
                neighborhood: "District 8 & City Hall",
                slug: "/lurie-d8-endorsement-reversal-manny-yekutiel-recall-rules",
                seoTitle: "Lurie's D8 Endorsement Reversal, Yekutiel & Recall Rules",
                metaDescription: "How Mayor Lurie backed and then dropped Manny Yekutiel in D8, plus what SF law actually requires to recall a sitting mayor.",
                tags: ["District 8", "Manny Yekutiel", "Brad Chapin", "Gary McCoy", "Recall Daniel Lurie"],
                pullQuote: "Mayor Lurie reversed his 'no plans' stance to endorse Manny Yekutiel on September 11 based on Yekutiel's personal denial—only to pull the endorsement three weeks later when new allegations surfaced. Here is the full timeline, and what San Francisco law actually requires for a mayoral recall.",
                title: "From Endorsement Reversal to Recall Talk: Inside the District 8 Fallout and SF's Recall Rules",
                summary: "Mayor Daniel Lurie's decision to back—and then abruptly drop—ally Manny Yekutiel in District 8 exposed a vetting failure at City Hall and fueled grassroots recall chatter.",
                author: "BayDotSF Editorial Team",
                date: "November 27, 2026",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80",
                caption: "Neighborhood political fallout in District 8 centered on Mission and Castro civic organizing following the October 1 endorsement withdrawal.",
                intro: "On July 2, 2026, Mayor Daniel Lurie told The San Francisco Standard he had \"no plans\" to endorse in the District 8 and District 10 supervisor races, declining to back longtime ally Manny Yekutiel as San Francisco police reviewed a 2020 sexual assault allegation (SF Standard, July 2, 2026; Mission Local, Sept. 11, 2026). Two months later, Lurie reversed himself—setting off a political firestorm that ended with Yekutiel's exit from the race.",
                receipts: [
                    {
                        label: "Brad Chapin's 2020 allegation",
                        text: "On June 30, 2026, political activist Brad Joseph Chapin publicly accused Yekutiel of sexually assaulting him at a February 21, 2020 Mission District house party, providing The Standard with a contemporaneous text message and filing an April 2026 police report that SFPD placed in inactive status in June with no criminal charges (SFist, June 30, 2026; Mission Local, Oct. 1, 2026). Yekutiel denied the allegation, telling KTVU Fox 2, \"What is being described did not happen... I did not do this\" (KTVU Fox 2, July 1, 2026)."
                    },
                    {
                        label: "The Sept. 11 reversal",
                        text: "On September 11, 2026, Lurie endorsed Yekutiel in District 8 (alongside Theo Ellington in District 10), explaining: \"I asked Manny directly about it. He assured me that the allegation simply was not true\" (SF Standard, Sept. 11, 2026; Mission Local, Oct. 1, 2026)."
                    },
                    {
                        label: "The Oct. 1 collapse and Nov. 3 vote",
                        text: "Three weeks later, on October 1, 2026, Lurie rescinded his endorsement after Ryan Clark and his partner came forward with a separate 2023 groping allegation, and Yekutiel dropped out of the race the same day (Mission Local, Oct. 1, 2026). On October 5, SF Democratic Party Chair Nancy Tung publicly apologized to Chapin, Clark, and Clark's partner over the party's handling of its August endorsement (KQED, Oct. 5, 2026). On November 3, Gary McCoy won District 8 and Theo Ellington won District 10 (Mission Local, Nov. 3, 2026)."
                    },
                    {
                        label: "Where recall organizing stands",
                        text: "While grassroots organizers have launched a placeholder website at recalllurie.org, no Notice of Intention or formal recall petition against Mayor Lurie has been filed with the San Francisco Department of Elections as of November 27, 2026."
                    }
                ],
                accountability: "Taking an accused political ally's private word as sufficient vetting—after publicly citing an active police review two months earlier—signaled to survivors that political loyalty outweighed due diligence. It took a second set of survivors coming forward on October 1 for City Hall to reverse course. For San Franciscans frustrated by that standard, any formal recall effort must clear steep legal thresholds set by city charter and state law, not just social media momentum.",
                actionBoxTitle: "Neighbor Action Box: Official SF Recall Rules & Civic Tracking",
                actionBoxItems: [
                    {
                        label: "How a Mayoral Recall Works in SF",
                        text: "Under the San Francisco Department of Elections Guide to Recalling Local Elected Officials, proponents must first serve a Notice of Intention on the Mayor, file it at City Hall Room 48 within 7 days, and wait for the Director of Elections to approve the petition format before collecting a single signature."
                    },
                    {
                        label: "The Signature Threshold",
                        text: "A citywide recall requires valid signatures from 10% of registered SF voters—roughly 53,000 verified signatures based on ~530,000 registered voters as of November 2026 (SF.gov)."
                    },
                    {
                        label: "Verify Official Filings",
                        text: "Check active petitions, ballot measures, and campaign filings directly with the SF Department of Elections at sfelections.gov, City Hall Room 48, (415) 554-4375, or sfvote@sfgov.org."
                    }
                ]
            },
            {
                id: 5,
                featured: false,
                category: "Housing & Shelter",
                neighborhood: "Pacific Heights & Citywide",
                slug: "/ai-rents-housing-unaffordability-alexander-lurie-real-estate",
                seoTitle: "AI Rents, Housing Costs & Alexander Lurie's Realty Boom",
                metaDescription: "San Francisco 1BR rents hit $4,490 as Mayor Lurie's half-brother Alexander Lurie celebrates AI-driven luxury sales at City Real Estate.",
                tags: ["Alexander Lurie", "City Real Estate", "Housing Affordability", "AI Boom", "Ellis Act"],
                pullQuote: "San Francisco median single-family home prices hit $2.375 million in October 2026 as all-cash AI wealth flooded the market. Meanwhile, Mayor Daniel Lurie's half-brother Alexander Lurie has cheered the luxury reset at City Real Estate while working renters fight to stay housed.",
                title: "Two San Franciscos: AI-Fueled Luxury Sales at City Real Estate vs. Working Families Priced Out",
                summary: "As San Francisco ranks among the world's least affordable housing markets, Mayor Daniel Lurie's half-brother Alexander Lurie is riding an all-cash, AI-driven luxury boom.",
                author: "BayDotSF Editorial Team",
                date: "November 27, 2026",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=900&q=80",
                caption: "San Francisco residential neighborhoods face stark affordability divides as median single-family home prices reached $2.375 million in October 2026.",
                intro: "For working San Franciscans, 2026 has felt like an economic vise: median single-family home prices climbed 28.38% year-over-year to $2,375,000 by October, with homes selling in an average of 12 days (The Lurie Group, Nov. 19, 2026). Yet in the city's luxury tier, Alexander Fromm Lurie—half-brother to Mayor Daniel Lurie—has been celebrating a market reset powered by artificial intelligence capital.",
                receipts: [
                    {
                        label: "Alexander Lurie's brokerage and family tie",
                        text: "Alexander Fromm Lurie is Mayor Daniel Lurie's younger half-brother (SF Standard, Sept. 30, 2026). In early 2025, shortly after Daniel Lurie's election, Alexander moved The Lurie Group from Compass to City Real Estate, where he serves as Executive Vice President, citing his brother's win as a \"significant factor\" in renewed optimism (The Real Deal, May 12, 2025; The Lurie Group Team)."
                    },
                    {
                        label: "The AI luxury surge",
                        text: "While public records do not confirm whether Alexander Lurie's personal sales doubled, City Real Estate's brokerage volume grew from $814 million in 2024 to $1 billion in 2025 and toward $1.5 billion in 2026 (Homes.com News, Aug. 17, 2026). Citywide $5M+ home sales nearly doubled year-over-year in March 2026 (The Lurie Group, Oct. 5, 2026), and every $10M+ bid placed by Alexander Lurie in 2026 was all-cash (SF Standard, Sept. 20, 2026). On the June 22, 2026 Real San Francisco Podcast episode \"SF Market Reset, The Energy Has Returned,\" Alexander Lurie and co-host Baxter Smith highlighted the AI boom, tightening inventory, and rising rents (Apple Podcasts)."
                    },
                    {
                        label: "PR name-dropping controversy",
                        text: "On September 30, 2026, The San Francisco Standard revealed that a PR consultant for City Real Estate had repeatedly pitched Alexander Lurie to reporters as \"brother of San Francisco Mayor Daniel Lurie\" since 2025—a practice the consultant pledged to stop after The Standard inquired (SF Standard, Sept. 30, 2026)."
                    },
                    {
                        label: "Global unaffordability for everyone else",
                        text: "A January 2026 Remitly study reported by KTVU Fox 2 ranked San Jose #1 and San Francisco #10 least affordable cities in the world to buy a home, finding a single San Francisco earner on an average $110,581 salary could afford just 39% of a typical $1.27 million home (KTVU Fox 2, Jan. 29, 2026)."
                    }
                ],
                accountability: "When a sitting mayor's family brokerage markets off-market $9.15 million average deals (The Lurie Group, Oct. 12, 2026) and PR pitches invoke the mayor's title, working renters have every reason to scrutinize whose recovery City Hall is prioritizing. Mayor Lurie signed legislation on November 24, 2026, increasing Ellis Act relocation payments by 25% (SF.gov, Nov. 24, 2026)—a step that helps displaced tenants after the fact, but does not stop all-cash speculation from pricing working families out of their neighborhoods in the first place.",
                actionBoxTitle: "Neighbor Action Box: Tenant Protections & Displacement Support",
                actionBoxItems: [
                    {
                        label: "Higher Ellis Act Relocation Payouts",
                        text: "Under legislation signed November 24, 2026, Ellis Act relocation payments increased by 25% (nearly $3,000 per person, with additional payments for elderly or disabled tenants raised to $9,304) (SF.gov, Nov. 24, 2026)."
                    },
                    {
                        label: "Free Neighborhood Tenant Clinics",
                        text: "Call Housing Rights Committee (415-703-8644, 11 Grove St.), Chinatown CDC (415-984-2728, 615 Grant Ave.), Mission Action (415-282-6209, 938 Valencia St.), Bayview-Hunters Point Tenants' Rights Clinic (415-808-5662, 1601 Lane St.), or SOMCAN (415-255-7693, 1038 Mission St.) (SF.gov Tenant and Landlord Resources)."
                    },
                    {
                        label: "311 Housing & Building Code Reporting",
                        text: "Report habitability violations, illegal lockouts, or street/sidewalk hazards 24/7 by dialing 311 (415-701-2311 outside SF) or visiting SF.gov 311 Online."
                    }
                ]
            }
        ];

        // Breaking News Ticker Items
        const tickerAlerts = [
            "SF 1BR median asking rents hit $4,490/month as City Hall expands Tenant Right to Counsel by $3M; Ellis Act payouts rise 25%.",
            "Union Square's Al Pastor Papi set to close Dec. 31 after a $25,000/month triple-net lease offer following building sale.",
            "SF 2026 Point-in-Time Count: Family homelessness rose 34% to 1,474 parents and children while general adult shelter capacity fell by 242 net beds."
        ];

        let currentTickerIndex = 0;
        let activeCategory = "All";
        let searchQuery = "";
        let currentOpenArticleId = null;

        // Populate formatted San Francisco date in the masthead
        function setFormattedDate() {
            const dateEl = document.getElementById("current-date");
            if (!dateEl) return;
            try {
                const now = new Date();
                const formatted = new Intl.DateTimeFormat("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "America/Los_Angeles"
                }).format(now);
                dateEl.textContent = `${formatted} • San Francisco, CA • Independent Local Reporting`;
            } catch (err) {
                dateEl.textContent = "San Francisco, California • Independent Local Reporting";
            }
        }

        // Initialize App on Load
        document.addEventListener("DOMContentLoaded", () => {
            setFormattedDate();
            updateHostingPreview();
            updateS3PolicyPreview();
            renderNews();

            // Support deep-linking directly to a story via #story-<id>
            const match = window.location.hash.match(/^#story-(\d+)$/);
            if (match) {
                const storyId = Number(match[1]);
                if (newsArticles.some(a => a.id === storyId)) {
                    openArticleModal(storyId);
                }
            }
        });

        // GitHub Pages helpers
        function getGitHubPagesConfig() {
            const rawUser = (document.getElementById("gh-username")?.value || "").trim().toLowerCase();
            const rawRepo = (document.getElementById("gh-repo-name")?.value || "").trim().toLowerCase();
            const username = rawUser.replace(/[^a-z0-9-]/g, "") || "khalilasjournal";
            const repo = rawRepo.replace(/[^a-z0-9._-]/g, "") || "bay-sf-news";
            return { username, repo };
        }

        function getGitHubPagesUrl() {
            const { username, repo } = getGitHubPagesConfig();
            return `https://${username}.github.io/${repo}/`;
        }

        function updateHostingPreview() {
            const { repo } = getGitHubPagesConfig();
            const pagesUrl = getGitHubPagesUrl();

            const modalPagesLink = document.getElementById("modal-gh-pages-link");
            const openPagesBtn = document.getElementById("open-gh-pages-btn");
            const headerPagesLink = document.getElementById("header-pages-link");
            const footerPagesLink = document.getElementById("footer-pages-link");
            const setupRepoCode = document.getElementById("gh-setup-repo-code");

            if (modalPagesLink) {
                modalPagesLink.href = pagesUrl;
                modalPagesLink.textContent = pagesUrl;
            }
            if (openPagesBtn) openPagesBtn.href = pagesUrl;
            if (headerPagesLink) headerPagesLink.href = pagesUrl;
            if (footerPagesLink) footerPagesLink.href = pagesUrl;
            if (setupRepoCode) setupRepoCode.textContent = repo;
        }

        function copyGitHubPagesUrl() {
            copyTextWithFeedback(getGitHubPagesUrl(), "copy-gh-url-btn", "Copied Pages URL!");
        }

        function getS3BucketAndRegion() {
            const rawBucket = (document.getElementById("s3-bucket-name")?.value || "").trim().toLowerCase();
            const sanitizedBucket = rawBucket.replace(/[^a-z0-9.-]/g, "") || "bay-sf-local-news-2026";
            const region = document.getElementById("s3-region-select")?.value || "us-west-1";
            return { bucketName: sanitizedBucket, region };
        }

        function getS3WebsiteEndpointUrl() {
            const { bucketName, region } = getS3BucketAndRegion();
            return `http://${bucketName}.s3-website-${region}.amazonaws.com`;
        }

        function getFormattedS3Policy() {
            const { bucketName } = getS3BucketAndRegion();
            return JSON.stringify({
                Version: "2012-10-17",
                Statement: [
                    {
                        Effect: "Allow",
                        Principal: "*",
                        Action: "s3:GetObject",
                        Resource: `arn:aws:s3:::${bucketName}/*`
                    }
                ]
            }, null, 2);
        }

        function updateS3PolicyPreview() {
            const endpointUrl = getS3WebsiteEndpointUrl();
            const policyEl = document.getElementById("s3-policy-code");
            if (policyEl) policyEl.textContent = getFormattedS3Policy();

            const modalEndpointLink = document.getElementById("modal-s3-endpoint-link");
            const openWebsiteBtn = document.getElementById("open-s3-website-btn");
            const headerLink = document.getElementById("header-s3-link");
            const footerLink = document.getElementById("footer-s3-link");

            if (modalEndpointLink) {
                modalEndpointLink.href = endpointUrl;
                modalEndpointLink.textContent = endpointUrl;
            }
            if (openWebsiteBtn) openWebsiteBtn.href = endpointUrl;
            if (headerLink) headerLink.href = endpointUrl;
            if (footerLink) footerLink.href = endpointUrl;
        }

        async function copyTextWithFeedback(text, buttonId, copiedLabel) {
            const btn = document.getElementById(buttonId);
            let copied = false;

            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(text);
                    copied = true;
                } catch (err) {
                    copied = false;
                }
            }

            if (!copied) {
                const tempTextarea = document.createElement("textarea");
                tempTextarea.value = text;
                tempTextarea.setAttribute("readonly", "");
                tempTextarea.style.position = "absolute";
                tempTextarea.style.left = "-9999px";
                document.body.appendChild(tempTextarea);
                tempTextarea.select();
                try {
                    copied = document.execCommand("copy");
                } catch (err) {
                    console.error("Failed to copy text to clipboard", err);
                }
                document.body.removeChild(tempTextarea);
            }

            if (copied && btn) {
                const originalText = btn.textContent;
                btn.textContent = copiedLabel;
                btn.classList.add("bg-emerald-700", "text-white");
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove("bg-emerald-700", "text-white");
                }, 2000);
            }
        }

        function copyS3EndpointUrl() {
            copyTextWithFeedback(getS3WebsiteEndpointUrl(), "copy-s3-url-btn", "Copied URL!");
        }

        function copyS3Policy() {
            copyTextWithFeedback(getFormattedS3Policy(), "copy-s3-btn", "Copied!");
        }

        // Cycle Breaking News Ticker
        function cycleTicker(direction) {
            const tickerEl = document.getElementById("ticker-text");
            if (!tickerEl) return;
            tickerEl.style.opacity = "0";
            setTimeout(() => {
                currentTickerIndex = (currentTickerIndex + direction + tickerAlerts.length) % tickerAlerts.length;
                tickerEl.textContent = tickerAlerts[currentTickerIndex];
                tickerEl.style.opacity = "1";
            }, 150);
        }

        // Filter by Category
        function filterCategory(category) {
            activeCategory = category;

            document.querySelectorAll(".category-btn").forEach(btn => {
                if (btn.dataset.category === category) {
                    btn.className = "category-btn active-cat px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-900 text-white cursor-pointer";
                } else {
                    btn.className = "category-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200 cursor-pointer";
                }
            });

            renderNews();
        }

        // Search Handler
        function handleSearch(value) {
            searchQuery = value.trim().toLowerCase();
            renderNews();
        }

        // Reset Filters
        function resetFilters() {
            searchQuery = "";
            const searchInput = document.getElementById("search-input");
            if (searchInput) searchInput.value = "";
            filterCategory("All");
        }

        // Render Featured Story & Article Grid
        function renderNews() {
            const featuredContainer = document.getElementById("featured-container");
            const articlesGrid = document.getElementById("articles-grid");
            const emptyState = document.getElementById("empty-state");
            const articleCount = document.getElementById("article-count");
            const feedHeading = document.getElementById("feed-heading");

            const filtered = newsArticles.filter(article => {
                const matchesCategory = activeCategory === "All" || article.category === activeCategory;
                const matchesSearch = !searchQuery ||
                    article.title.toLowerCase().includes(searchQuery) ||
                    article.summary.toLowerCase().includes(searchQuery) ||
                    article.neighborhood.toLowerCase().includes(searchQuery) ||
                    article.category.toLowerCase().includes(searchQuery) ||
                    (article.tags && article.tags.some(t => t.toLowerCase().includes(searchQuery)));
                return matchesCategory && matchesSearch;
            });

            if (filtered.length === 0) {
                featuredContainer.innerHTML = "";
                articlesGrid.innerHTML = "";
                emptyState.classList.remove("hidden");
                articleCount.textContent = "0 stories";
                return;
            }

            emptyState.classList.add("hidden");

            const leadStory = filtered[0];
            const remainingStories = filtered.slice(1);

            featuredContainer.innerHTML = `
                <article onclick="openArticleModal(${leadStory.id})" class="group cursor-pointer bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition">
                    <div class="relative overflow-hidden">
                        <img src="${leadStory.image}" alt="${leadStory.title}" onerror="this.src='https://placehold.co/1000x520/1c1917/fafaf9?text=Bay.SF+Lead+Story'" class="w-full h-64 sm:h-80 object-cover group-hover:scale-[1.02] transition duration-500">
                        <div class="absolute top-4 left-4 flex items-center gap-2">
                            <span class="bg-golden-500 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                                Lead Dispatch
                            </span>
                            <span class="bg-stone-950/80 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                                ${leadStory.neighborhood}
                            </span>
                        </div>
                    </div>
                    <div class="p-6 sm:p-7">
                        <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bay-700 mb-2">
                            <span>${leadStory.category}</span>
                            <span class="text-stone-300">•</span>
                            <span class="text-stone-500 font-medium normal-case">${leadStory.date}</span>
                        </div>
                        <h1 class="font-serif font-bold text-2xl sm:text-3xl text-stone-950 group-hover:text-golden-500 transition leading-tight">
                            ${leadStory.title}
                        </h1>
                        <p class="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
                            ${leadStory.summary}
                        </p>
                        <div class="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                            <span class="font-semibold text-stone-800">${leadStory.author}</span>
                            <span class="inline-flex items-center gap-1 font-semibold text-stone-900 group-hover:translate-x-0.5 transition">
                                Read full story (${leadStory.readTime}) →
                            </span>
                        </div>
                    </div>
                </article>
            `;

            feedHeading.textContent = activeCategory === "All" ? "More San Francisco Dispatches" : `${activeCategory} Coverage`;
            articleCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'story' : 'stories'}`;

            articlesGrid.innerHTML = remainingStories.map(article => `
                <article onclick="openArticleModal(${article.id})" class="group cursor-pointer bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition">
                    <div>
                        <div class="relative overflow-hidden">
                            <img src="${article.image}" alt="${article.title}" onerror="this.src='https://placehold.co/600x360/292524/fafaf9?text=Bay.SF+News'" class="w-full h-48 object-cover group-hover:scale-[1.03] transition duration-500">
                            <span class="absolute bottom-3 left-3 bg-stone-950/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                                ${article.neighborhood}
                            </span>
                        </div>
                        <div class="p-5">
                            <div class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-golden-500 mb-1.5">
                                <span>${article.category}</span>
                                <span class="text-stone-300">•</span>
                                <span class="text-stone-500 font-medium normal-case">${article.date}</span>
                            </div>
                            <h3 class="font-serif font-bold text-xl text-stone-950 group-hover:text-golden-500 transition leading-snug">
                                ${article.title}
                            </h3>
                            <p class="text-stone-600 text-sm mt-2 line-clamp-3 leading-relaxed">
                                ${article.summary}
                            </p>
                        </div>
                    </div>
                    <div class="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                        <span class="truncate max-w-[65%]">${article.author.split(',')[0]}</span>
                        <span class="font-semibold text-stone-900">${article.readTime}</span>
                    </div>
                </article>
            `).join("");
        }

        // Open Full Article Reader Modal
        function openArticleModal(id) {
            const article = newsArticles.find(item => item.id === id);
            if (!article) return;

            currentOpenArticleId = id;
            document.getElementById("modal-category").textContent = article.category;
            document.getElementById("modal-neighborhood").textContent = article.neighborhood;
            document.getElementById("modal-title").textContent = article.title;
            document.getElementById("modal-author").textContent = article.author;
            document.getElementById("modal-date").textContent = article.date;
            document.getElementById("modal-readtime").textContent = article.readTime;

            const imgEl = document.getElementById("modal-image");
            imgEl.src = article.image;
            imgEl.alt = article.title;
            document.getElementById("modal-caption").textContent = article.caption;

            const contentContainer = document.getElementById("modal-content");
            const receiptsHtml = article.receipts.map(item => `
                <li class="leading-relaxed">
                    <strong class="text-stone-950">${item.label}:</strong> ${item.text}
                </li>
            `).join("");
            const actionItemsHtml = article.actionBoxItems.map(item => `
                <li class="leading-relaxed">
                    <strong class="text-bay-900">${item.label}:</strong> ${item.text}
                </li>
            `).join("");
            const tagsHtml = (article.tags || []).map(tag => `
                <span class="px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 text-[11px] font-medium border border-stone-200">${tag}</span>
            `).join("");

            contentContainer.innerHTML = `
                <blockquote class="border-l-4 border-golden-500 bg-stone-50 px-4 py-3 rounded-r-xl font-serif italic text-stone-800 text-base sm:text-lg leading-relaxed">
                    ${article.pullQuote}
                </blockquote>
                <p>${article.intro}</p>
                <div class="pt-2">
                    <h3 class="font-serif font-bold text-xl text-stone-950 mb-3">What Actually Happened (The Receipts)</h3>
                    <ul class="list-disc pl-5 space-y-3 text-stone-700">
                        ${receiptsHtml}
                    </ul>
                </div>
                <div class="pt-2">
                    <h3 class="font-serif font-bold text-xl text-stone-950 mb-2">The Accountability Check</h3>
                    <p>${article.accountability}</p>
                </div>
                <div class="bg-bay-50 border border-bay-100 rounded-2xl p-5 space-y-3">
                    <h3 class="font-serif font-bold text-lg text-bay-900">${article.actionBoxTitle}</h3>
                    <ul class="list-disc pl-5 space-y-2 text-sm text-stone-700">
                        ${actionItemsHtml}
                    </ul>
                </div>
                <div class="pt-2 flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400 mr-1">Tags:</span>
                    ${tagsHtml}
                </div>
            `;

            const modal = document.getElementById("article-modal");
            modal.classList.remove("hidden");
            document.body.classList.add("overflow-hidden");
        }

        // Close Article Modal
        function closeArticleModal() {
            const modal = document.getElementById("article-modal");
            if (modal) modal.classList.add("hidden");
            if (document.getElementById("s3-modal")?.classList.contains("hidden")) {
                document.body.classList.remove("overflow-hidden");
            }
            currentOpenArticleId = null;
            if (window.location.hash.startsWith("#story-")) {
                history.replaceState(null, "", window.location.pathname + window.location.search);
            }
        }

        // Modal Backdrop & Escape Key Listeners
        document.getElementById("article-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "article-modal") closeArticleModal();
        });
        document.getElementById("s3-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "s3-modal") closeS3Modal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (currentOpenArticleId !== null) closeArticleModal();
                const s3Modal = document.getElementById("s3-modal");
                if (s3Modal && !s3Modal.classList.contains("hidden")) closeS3Modal();
            }
        });

        // Open and Close Hosting & S3 Modal
        function openS3Modal() {
            updateHostingPreview();
            updateS3PolicyPreview();
            document.getElementById("s3-modal")?.classList.remove("hidden");
            document.body.classList.add("overflow-hidden");
        }

        function closeS3Modal() {
            document.getElementById("s3-modal")?.classList.add("hidden");
            if (currentOpenArticleId === null) {
                document.body.classList.remove("overflow-hidden");
            }
        }

        // Copy Article Link
        function copyArticleLink() {
            const shareUrl = `${window.location.origin}${window.location.pathname}#story-${currentOpenArticleId}`;
            copyTextWithFeedback(shareUrl, "copy-link-btn", "Copied!");
        }

        // Simulated Transit Widget Refresh
        function refreshTransit() {
            const btn = document.getElementById("refresh-transit-btn");
            if (!btn) return;
            btn.textContent = "Updating...";
            setTimeout(() => {
                btn.textContent = "Updated just now";
                setTimeout(() => {
                    btn.textContent = "Refresh";
                }, 2500);
            }, 400);
        }

        // Submit Community News Tip Form
        function submitNewsTip(event) {
            event.preventDefault();
            const neighborhood = document.getElementById("tip-neighborhood").value;
            const headline = document.getElementById("tip-headline").value.trim();

            if (!headline) return;

            const confirmationBox = document.getElementById("tip-confirmation");
            const summaryText = document.getElementById("tip-summary-text");

            summaryText.textContent = `Logged for the ${neighborhood} beat: "${headline.substring(0, 75)}${headline.length > 75 ? '...' : ''}"`;
            confirmationBox.classList.remove("hidden");

            document.getElementById("tip-form").reset();
        }
    </script>
</body>
</html>
