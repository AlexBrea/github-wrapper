/**
 * GitHub Wrapped 2025 - Bundle
 * 
 * A visual summary of your GitHub activity, inspired by Spotify Wrapped.
 * Built with Alpine.js and Tailwind CSS.
 * 
 * This file bundles all modules for use without a build tool.
 * 
 * @version 1.0.0
 */

'use strict';

// =============================================================================
// CONSTANTS
// =============================================================================

const LANGUAGE_COLORS = {
    'JavaScript': '#f1e05a',
    'TypeScript': '#3178c6',
    'Python': '#3572A5',
    'Java': '#b07219',
    'C++': '#f34b7d',
    'C': '#555555',
    'C#': '#178600',
    'PHP': '#4F5D95',
    'Ruby': '#701516',
    'Go': '#00ADD8',
    'Rust': '#dea584',
    'Swift': '#F05138',
    'Kotlin': '#A97BFF',
    'Dart': '#00B4AB',
    'Scala': '#c22d40',
    'R': '#198CE7',
    'Shell': '#89e051',
    'HTML': '#e34c26',
    'CSS': '#563d7c',
    'SCSS': '#c6538c',
    'Vue': '#41b883',
    'Svelte': '#ff3e00',
    'Lua': '#000080',
    'Perl': '#0298c3',
    'Haskell': '#5e5086',
    'Elixir': '#6e4a7e',
    'Clojure': '#db5855',
    'Objective-C': '#438eff',
    'MATLAB': '#e16737',
    'PowerShell': '#012456',
    'Dockerfile': '#384d54',
    'Jupyter Notebook': '#DA5B0B',
    'Astro': '#ff5a03',
};

// =============================================================================
// TRANSLATIONS
// =============================================================================

const TRANSLATIONS = {
    es: {
        // Landing
        title: 'GitHub Wrapped',
        subtitle: 'Descubre tu año en código',
        terminalCmd: '$ git log --year=2025 --pretty',
        classicCmd: '// git log --year=2025',
        tokenInfo: 'Con token: detecta tu usuario, incluye repos privados y muestra contribuciones reales. Sin token: solo datos públicos.',
        usernamePlaceholder: 'Tu usuario de GitHub',
        addToken: '¿Tienes repos privados? Añade tu token',
        tokenPlaceholder: 'ghp_xxxxxxxxxxxx',
        displayStyle: 'Estilo de visualización',
        terminal: 'Terminal',
        classic: 'Classic',
        startBtnTerminal: '$ git log --oneline',
        startBtnClassic: 'Ver mi Wrapped',
        
        // Advanced settings
        advancedSettings: 'Ajustes avanzados',
        selectYear: 'Seleccionar año',
        customRange: 'Rango personalizado',
        startDateLabel: 'Fecha inicio',
        endDateLabel: 'Fecha fin',
        
        // Slide 1 - Welcome
        hello: '¡Hola,',
        welcomeMsg: 'Veamos qué tal te fue en GitHub este año',
        following: 'Siguiendo',
        followers: 'Seguidores',
        publicRepos: 'Repos públicos',
        
        // Slide 2 - Commits
        contributions: 'contribuciones',
        thisYearShines: 'Este año te espera para brillar',
        greatYear: '¡Gran año de código!',
        
        // Slide 3 - Languages
        yourLanguages: 'Tus lenguajes',
        mainLanguage: 'Tu lenguaje principal',
        
        // Slide 4 - Repos
        featuredRepos: 'Tus repos destacados',
        stars: 'stars',
        forks: 'forks',
        
        // Slide 5 - Day Activity
        favoriteDay: 'Tu día favorito',
        youCodeMore: 'Codeas más los',
        
        // Slide 6 - More Stats
        moreStats: 'Más datos',
        activeMonth: 'Mes más activo',
        productiveHour: 'Hora productiva',
        reviews: 'Reviews',
        pullRequests: 'Pull Requests',
        accountAge: 'Años en GitHub',
        consistency: 'Días activos',
        busiestDay: 'Mejor día',

        // Slide 7 - Personality
        devPersonality: 'Tu personalidad dev',
        analyzingDNA: 'Analizando tu ADN de código',
        achievements: 'Logros desbloqueados',
        rankTitle: 'Tu ranking',
        rankSuffix: 'de los developers',
        
        // Slide 8 - Summary
        yearSummary: 'Tu resumen del año',
        withLanguages: 'con',
        languages: 'lenguajes',
        downloadCard: 'Descargar tarjeta',
        downloadStory: 'Descargar Story',
        shareLinkedIn: 'Compartir en LinkedIn',
        startOver: 'Volver a empezar',
        
        // Terminal commands
        cmdWhoami: 'whoami',
        cmdCountContribs: 'git log --oneline --since="2025-01-01" | wc -l',
        cmdAnalyzeLanguages: 'cat repos/*.* | sort | uniq -c | head -1',
        cmdListRepos: 'gh repo list --sort stars --limit 4',
        cmdAnalyzePattern: 'git log --pretty=format:"%ad" --date=format:"%A" | sort | uniq -c | sort -nr | head -1',
        cmdActivityStats: 'git activity --month --hour --reviews',
        cmdAnalyzePersonality: 'typeof developer | analyze --personality',
        cmdExportSummary: 'git wrapped --year 2025 --export',
        
        // Terminal outputs
        outputCounting: 'Contando contribuciones...',
        outputAnalyzingLangs: 'Analizando lenguajes...',
        outputLoadingRepos: 'Cargando repositorios...',
        outputAnalyzingPattern: 'Analizando patrón semanal...',
        outputCalculatingRhythm: 'Calculando ritmo de trabajo...',
        outputProcessingProfile: 'Procesando perfil...',
        outputGeneratingSummary: 'Generando resumen...',
        
        // Errors
        errorNoUser: 'Por favor, introduce tu usuario de GitHub o añade tu token',
        errorNotFound: 'Usuario no encontrado',
        errorGeneric: 'Error al obtener datos. Verifica el usuario o token.',
        
        // Days
        days: {
            'Sunday': 'Domingo',
            'Monday': 'Lunes',
            'Tuesday': 'Martes',
            'Wednesday': 'Miércoles',
            'Thursday': 'Jueves',
            'Friday': 'Viernes',
            'Saturday': 'Sábado'
        },
        daysShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
        months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
        
        // Time styles
        hourRanges: {
            night: 'Madrugador nocturno',
            morning: 'Madrugador',
            noon: 'Mediodía productivo',
            afternoon: 'Tardes de código',
            evening: 'Noches de código'
        },
        
        // Personalities
        personalities: {
            'Arquitecto Nocturno': 'Arquitecto Nocturno',
            'Full Stack Madrugador': 'Full Stack Madrugador',
            'Guerrero Open Source': 'Guerrero Open Source',
            'Artesano del Código': 'Artesano del Código',
            'Explorador Políglota': 'Explorador Políglota',
            'Ninja del Backend': 'Ninja del Backend',
            'Mago del Frontend': 'Mago del Frontend',
            'Desarrollador Equilibrado': 'Desarrollador Equilibrado'
        },
        
        // Achievements
        achievementTitles: {
            fireStreak: 'Racha de Fuego',
            thousandCommits: 'Mil Commits',
            polyglot: 'Políglota',
            rockstar: 'Estrella de Rock',
            reviewer: 'Code Reviewer',
            prMaster: 'PR Master',
            forker: 'Fork Master'
        },
        achievementDescs: {
            fireStreak: 'días seguidos codeando',
            thousandCommits: 'contribuciones este año',
            polyglot: 'lenguajes dominados',
            rockstar: 'stars en tus repos',
            reviewer: 'code reviews realizados',
            prMaster: 'pull requests',
            forker: 'forks en tus repos'
        }
    },
    en: {
        // Landing
        title: 'GitHub Wrapped',
        subtitle: 'Discover your year in code',
        terminalCmd: '$ git log --year=2025 --pretty',
        classicCmd: '// git log --year=2025',
        tokenInfo: 'With token: auto-detect username, includes private repos and real contributions. Without token: public data only.',
        usernamePlaceholder: 'Your GitHub username',
        addToken: 'Have private repos? Add your token',
        tokenPlaceholder: 'ghp_xxxxxxxxxxxx',
        displayStyle: 'Display style',
        terminal: 'Terminal',
        classic: 'Classic',
        startBtnTerminal: '$ git log --oneline',
        startBtnClassic: 'View my Wrapped',
        
        // Advanced settings
        advancedSettings: 'Advanced settings',
        selectYear: 'Select year',
        customRange: 'Custom range',
        startDateLabel: 'Start date',
        endDateLabel: 'End date',
        
        // Slide 1 - Welcome
        hello: 'Hello,',
        welcomeMsg: "Let's see how your GitHub year went",
        following: 'Following',
        followers: 'Followers',
        publicRepos: 'Public repos',
        
        // Slide 2 - Commits
        contributions: 'contributions',
        thisYearShines: 'This year awaits you to shine',
        greatYear: 'Great year of code!',
        
        // Slide 3 - Languages
        yourLanguages: 'Your languages',
        mainLanguage: 'Your main language',
        
        // Slide 4 - Repos
        featuredRepos: 'Your featured repos',
        stars: 'stars',
        forks: 'forks',
        
        // Slide 5 - Day Activity
        favoriteDay: 'Your favorite day',
        youCodeMore: 'You code more on',
        
        // Slide 6 - More Stats
        moreStats: 'More stats',
        activeMonth: 'Most active month',
        productiveHour: 'Productive hour',
        reviews: 'Reviews',
        pullRequests: 'Pull Requests',
        accountAge: 'Years on GitHub',
        consistency: 'Active days',
        busiestDay: 'Best day',

        // Slide 7 - Personality
        devPersonality: 'Your dev personality',
        analyzingDNA: 'Analyzing your code DNA',
        achievements: 'Achievements unlocked',
        rankTitle: 'Your ranking',
        rankSuffix: 'of developers',
        
        // Slide 8 - Summary
        yearSummary: 'Your year summary',
        withLanguages: 'with',
        languages: 'languages',
        downloadCard: 'Download card',
        downloadStory: 'Download Story',
        shareLinkedIn: 'Share on LinkedIn',
        startOver: 'Start over',
        
        // Terminal commands
        cmdWhoami: 'whoami',
        cmdCountContribs: 'git log --oneline --since="2025-01-01" | wc -l',
        cmdAnalyzeLanguages: 'cat repos/*.* | sort | uniq -c | head -1',
        cmdListRepos: 'gh repo list --sort stars --limit 4',
        cmdAnalyzePattern: 'git log --pretty=format:"%ad" --date=format:"%A" | sort | uniq -c | sort -nr | head -1',
        cmdActivityStats: 'git activity --month --hour --reviews',
        cmdAnalyzePersonality: 'typeof developer | analyze --personality',
        cmdExportSummary: 'git wrapped --year 2025 --export',
        
        // Terminal outputs
        outputCounting: 'Counting contributions...',
        outputAnalyzingLangs: 'Analyzing languages...',
        outputLoadingRepos: 'Loading repositories...',
        outputAnalyzingPattern: 'Analyzing weekly pattern...',
        outputCalculatingRhythm: 'Calculating work rhythm...',
        outputProcessingProfile: 'Processing profile...',
        outputGeneratingSummary: 'Generating summary...',
        
        // Errors
        errorNoUser: 'Please enter your GitHub username or add your token',
        errorNotFound: 'User not found',
        errorGeneric: 'Error fetching data. Check your username or token.',
        
        // Days
        days: {
            'Sunday': 'Sunday',
            'Monday': 'Monday',
            'Tuesday': 'Tuesday',
            'Wednesday': 'Wednesday',
            'Thursday': 'Thursday',
            'Friday': 'Friday',
            'Saturday': 'Saturday'
        },
        daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        months: ['January', 'February', 'March', 'April', 'May', 'June',
                 'July', 'August', 'September', 'October', 'November', 'December'],
        
        // Time styles
        hourRanges: {
            night: 'Night owl',
            morning: 'Early bird',
            noon: 'Noon warrior',
            afternoon: 'Afternoon coder',
            evening: 'Evening hacker'
        },
        
        // Personalities
        personalities: {
            'Arquitecto Nocturno': 'Night Architect',
            'Full Stack Madrugador': 'Early Bird Full Stack',
            'Guerrero Open Source': 'Open Source Warrior',
            'Artesano del Código': 'Code Craftsman',
            'Explorador Políglota': 'Polyglot Explorer',
            'Ninja del Backend': 'Backend Ninja',
            'Mago del Frontend': 'Frontend Wizard',
            'Desarrollador Equilibrado': 'Balanced Developer'
        },
        
        // Achievements
        achievementTitles: {
            fireStreak: 'Fire Streak',
            thousandCommits: 'Thousand Commits',
            polyglot: 'Polyglot',
            rockstar: 'Rockstar',
            reviewer: 'Code Reviewer',
            prMaster: 'PR Master',
            forker: 'Fork Master'
        },
        achievementDescs: {
            fireStreak: 'consecutive coding days',
            thousandCommits: 'contributions this year',
            polyglot: 'languages mastered',
            rockstar: 'stars on your repos',
            reviewer: 'code reviews done',
            prMaster: 'pull requests',
            forker: 'forks on your repos'
        }
    }
};

// Helper function to get day names based on current language
const getDayNames = (lang = 'es') => TRANSLATIONS[lang].days;
const getDayShortNames = (lang = 'es') => TRANSLATIONS[lang].daysShort;
const getMonthNames = (lang = 'es') => TRANSLATIONS[lang].months;

// Backwards compatibility - default to English day names for internal processing
const DAY_NAMES = {
    'Sunday': 'Sunday',
    'Monday': 'Monday',
    'Tuesday': 'Tuesday',
    'Wednesday': 'Wednesday',
    'Thursday': 'Thursday',
    'Friday': 'Friday',
    'Saturday': 'Saturday'
};
const DAY_SHORT_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December'];

const CONFIG = {
    GITHUB_API_URL: 'https://api.github.com',
    ANIMATION_DURATION: 2000,
    ANIMATION_STEPS: 60,
    SWIPE_THRESHOLD: 50,
    TOTAL_SLIDES: 8
};

// =============================================================================
// GITHUB API SERVICE
// =============================================================================

class GitHubAPIService {
    constructor(token = '') {
        this.token = token;
        this.baseUrl = CONFIG.GITHUB_API_URL;
    }

    getHeaders() {
        const headers = { 'Accept': 'application/vnd.github.v3+json' };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    async getAuthenticatedUser() {
        const response = await fetch(`${this.baseUrl}/user`, {
            headers: this.getHeaders()
        });
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Token invalido. Verifica que el token sea correcto.');
            }
            throw new Error('Error al obtener el usuario autenticado');
        }
        return response.json();
    }

    async getUser(username) {
        const response = await fetch(`${this.baseUrl}/users/${username}`, {
            headers: this.getHeaders()
        });
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Usuario no encontrado. Verifica el nombre de usuario.');
            }
            if (response.status === 401) {
                throw new Error('Token invalido. Verifica que el token sea correcto.');
            }
            throw new Error('Error al obtener datos del usuario');
        }
        return response.json();
    }

    async getRepositories(username) {
        const endpoint = this.token
            ? `${this.baseUrl}/user/repos?per_page=100&sort=updated&affiliation=owner`
            : `${this.baseUrl}/users/${username}/repos?per_page=100&sort=updated`;
        const response = await fetch(endpoint, { headers: this.getHeaders() });
        return response.json();
    }

    async getEvents(username) {
        const response = await fetch(
            `${this.baseUrl}/users/${username}/events?per_page=100`,
            { headers: this.getHeaders() }
        );
        return response.json();
    }

    async getContributions(username, startDate = null, endDate = null) {
        if (!this.token) return null;

        // Build date parameters for GraphQL
        const dateParams = startDate && endDate 
            ? `(from: "${startDate}T00:00:00Z", to: "${endDate}T23:59:59Z")`
            : '';

        const query = `
            query($username: String!) {
                user(login: $username) {
                    contributionsCollection${dateParams} {
                        totalCommitContributions
                        totalPullRequestContributions
                        totalIssueContributions
                        totalPullRequestReviewContributions
                        contributionCalendar {
                            totalContributions
                            weeks {
                                contributionDays {
                                    contributionCount
                                    date
                                    weekday
                                }
                            }
                        }
                    }
                }
            }
        `;

        try {
            const response = await fetch(`${this.baseUrl}/graphql`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query, variables: { username } })
            });
            const data = await response.json();
            if (data.errors) {
                console.warn('GraphQL errors:', data.errors);
                return null;
            }
            return data.data?.user?.contributionsCollection || null;
        } catch (error) {
            console.warn('Error fetching contributions:', error);
            return null;
        }
    }

    async getAllUserData(username, startDate = null, endDate = null) {
        const [user, repos, events] = await Promise.all([
            this.getUser(username),
            this.getRepositories(username),
            this.getEvents(username)
        ]);
        const contributions = await this.getContributions(username, startDate, endDate);
        return { user, repos, events, contributions };
    }
}

// =============================================================================
// STATS PROCESSOR
// =============================================================================

class StatsProcessor {
    static calculateTopLanguages(repos) {
        const languageCounts = {};
        let totalCount = 0;
        repos.forEach(repo => {
            if (repo.language) {
                languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
                totalCount++;
            }
        });
        return Object.entries(languageCounts)
            .map(([name, count]) => ({
                name,
                count,
                percentage: Math.round((count / totalCount) * 100),
                color: LANGUAGE_COLORS[name] || '#8b5cf6'
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);
    }

    static getTopRepositories(repos) {
        return repos
            .filter(repo => !repo.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6)
            .map(repo => ({
                name: repo.name,
                description: repo.description,
                stars: repo.stargazers_count,
                forks: repo.forks_count,
                language: repo.language,
                languageColor: LANGUAGE_COLORS[repo.language] || '#8b5cf6',
                url: repo.html_url
            }));
    }

    static calculateActivityByDay(events, contributionData, lang = 'es') {
        const activityByDayCount = [0, 0, 0, 0, 0, 0, 0];
        if (contributionData?.contributionCalendar?.weeks) {
            contributionData.contributionCalendar.weeks.forEach(week => {
                week.contributionDays.forEach(day => {
                    activityByDayCount[day.weekday] += day.contributionCount;
                });
            });
        } else {
            events.forEach(event => {
                const date = new Date(event.created_at);
                activityByDayCount[date.getDay()]++;
            });
        }
        const maxActivity = Math.max(...activityByDayCount);
        const dayNames = Object.values(TRANSLATIONS[lang]?.days || TRANSLATIONS.es.days);
        const dayShortNames = TRANSLATIONS[lang]?.daysShort || TRANSLATIONS.es.daysShort;
        const activityByDay = activityByDayCount.map((count, index) => ({
            name: dayNames[index],
            short: dayShortNames[index],
            count,
            percentage: maxActivity > 0 ? Math.round((count / maxActivity) * 100) : 0,
            isMax: count === maxActivity && count > 0
        }));
        const mostActiveDayIndex = activityByDayCount.indexOf(maxActivity);
        const mostActiveDay = dayNames[mostActiveDayIndex];
        return { activityByDay, mostActiveDay };
    }

    static calculateMostActiveMonth(events, contributionData, lang = 'es') {
        const monthlyActivity = new Array(12).fill(0);
        if (contributionData?.contributionCalendar?.weeks) {
            contributionData.contributionCalendar.weeks.forEach(week => {
                week.contributionDays.forEach(day => {
                    const month = new Date(day.date).getMonth();
                    monthlyActivity[month] += day.contributionCount;
                });
            });
        } else if (events.length > 0) {
            events.forEach(event => {
                const month = new Date(event.created_at).getMonth();
                monthlyActivity[month]++;
            });
        }
        const maxMonthActivity = Math.max(...monthlyActivity);
        const monthNames = TRANSLATIONS[lang]?.months || TRANSLATIONS.es.months;
        return maxMonthActivity > 0 ? monthNames[monthlyActivity.indexOf(maxMonthActivity)] : 'N/A';
    }

    static calculateMostProductiveHour(events, lang = 'es') {
        if (events.length === 0) return 'N/A';
        const hourlyActivity = new Array(24).fill(0);
        events.forEach(event => {
            const hour = new Date(event.created_at).getHours();
            hourlyActivity[hour]++;
        });
        const maxHourActivity = Math.max(...hourlyActivity);
        if (maxHourActivity === 0) return 'N/A';
        const peakHour = hourlyActivity.indexOf(maxHourActivity);
        const hourRanges = lang === 'en' 
            ? { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', night: 'Night' }
            : { morning: 'Mañana', afternoon: 'Tarde', evening: 'Noche', night: 'Madrugada' };
        if (peakHour >= 6 && peakHour < 12) return `${peakHour}:00 - ${hourRanges.morning}`;
        if (peakHour >= 12 && peakHour < 18) return `${peakHour}:00 - ${hourRanges.afternoon}`;
        if (peakHour >= 18 && peakHour < 22) return `${peakHour}:00 - ${hourRanges.evening}`;
        return `${peakHour}:00 - ${hourRanges.night}`;
    }

    static calculateContributions(events, contributionData) {
        if (contributionData) {
            return {
                totalCommits: contributionData.totalCommitContributions || 0,
                totalPRs: contributionData.totalPullRequestContributions || 0,
                totalIssues: contributionData.totalIssueContributions || 0,
                totalReviews: contributionData.totalPullRequestReviewContributions || 0,
                totalContributions: contributionData.contributionCalendar?.totalContributions || 0
            };
        }
        let totalCommits = 0, totalPRs = 0, totalIssues = 0, totalReviews = 0;
        events.forEach(event => {
            switch (event.type) {
                case 'PushEvent': totalCommits += event.payload?.commits?.length || 1; break;
                case 'PullRequestEvent': totalPRs++; break;
                case 'IssuesEvent': totalIssues++; break;
                case 'PullRequestReviewEvent': totalReviews++; break;
            }
        });
        return { totalCommits, totalPRs, totalIssues, totalReviews, totalContributions: Math.round(events.length * 4) };
    }

    static calculateContributionLevels(contributionData) {
        if (contributionData?.contributionCalendar?.weeks) {
            const levels = [];
            contributionData.contributionCalendar.weeks.slice(-52).forEach(week => {
                const weekTotal = week.contributionDays.reduce((sum, day) => sum + day.contributionCount, 0);
                levels.push(weekTotal === 0 ? 0 : weekTotal < 5 ? 1 : weekTotal < 10 ? 2 : weekTotal < 20 ? 3 : 4);
            });
            return levels;
        }
        return Array.from({ length: 52 }, () => Math.floor(Math.random() * 5));
    }

    static calculateStreakFromCalendar(calendar) {
        if (!calendar?.weeks) return 0;
        let maxStreak = 0, currentStreak = 0;
        calendar.weeks.forEach(week => {
            week.contributionDays.forEach(day => {
                if (day.contributionCount > 0) {
                    currentStreak++;
                    maxStreak = Math.max(maxStreak, currentStreak);
                } else {
                    currentStreak = 0;
                }
            });
        });
        return maxStreak;
    }

    static calculateStreakFromEvents(events) {
        if (!events.length) return 0;
        const dates = events
            .map(e => new Date(e.created_at).toDateString())
            .filter((date, index, self) => self.indexOf(date) === index)
            .sort((a, b) => new Date(a) - new Date(b));
        let maxStreak = 1, currentStreak = 1;
        for (let i = 1; i < dates.length; i++) {
            const diffDays = Math.round((new Date(dates[i]) - new Date(dates[i - 1])) / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
                currentStreak++;
                maxStreak = Math.max(maxStreak, currentStreak);
            } else {
                currentStreak = 1;
            }
        }
        return maxStreak;
    }

    static calculateTotalStars(repos) {
        return repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    }

    static calculateTotalForks(repos) {
        return repos.reduce((sum, repo) => sum + repo.forks_count, 0);
    }

    static calculateAccountAge(createdAt) {
        if (!createdAt) return 0;
        const created = new Date(createdAt);
        const now = new Date();
        let years = now.getFullYear() - created.getFullYear();
        const hasNotHadAnniversaryYet =
            now.getMonth() < created.getMonth() ||
            (now.getMonth() === created.getMonth() && now.getDate() < created.getDate());
        if (hasNotHadAnniversaryYet) years--;
        return Math.max(0, years);
    }

    static calculateBusiestDay(contributionData) {
        const weeks = contributionData?.contributionCalendar?.weeks;
        if (!weeks) return null;
        let best = null;
        weeks.forEach(week => {
            week.contributionDays.forEach(day => {
                if (!best || day.contributionCount > best.count) {
                    best = { date: day.date, count: day.contributionCount };
                }
            });
        });
        return best && best.count > 0 ? best : null;
    }

    static calculateConsistency(contributionData) {
        const weeks = contributionData?.contributionCalendar?.weeks;
        if (!weeks) return 0;
        let totalDays = 0, activeDays = 0;
        weeks.forEach(week => {
            week.contributionDays.forEach(day => {
                totalDays++;
                if (day.contributionCount > 0) activeDays++;
            });
        });
        return totalDays > 0 ? Math.round((activeDays / totalDays) * 100) : 0;
    }

    static calculateWeekendRatio(activityByDay) {
        if (!activityByDay || activityByDay.length < 7) return 0;
        const total = activityByDay.reduce((sum, day) => sum + day.count, 0);
        if (total === 0) return 0;
        const weekend = activityByDay[0].count + activityByDay[6].count;
        return Math.round((weekend / total) * 100);
    }

    static calculateRankPercentile(totalContributions) {
        if (totalContributions >= 3000) return 1;
        if (totalContributions >= 2000) return 5;
        if (totalContributions >= 1000) return 10;
        if (totalContributions >= 500) return 25;
        if (totalContributions >= 200) return 40;
        if (totalContributions >= 50) return 60;
        return 80;
    }

    static processAll(repos, events, contributionData, lang = 'es', accountCreatedAt = null) {
        const topLanguages = this.calculateTopLanguages(repos);
        const topRepos = this.getTopRepositories(repos);
        const { activityByDay, mostActiveDay } = this.calculateActivityByDay(events, contributionData, lang);
        const mostActiveMonth = this.calculateMostActiveMonth(events, contributionData, lang);
        const mostActiveHour = this.calculateMostProductiveHour(events, lang);
        const contributions = this.calculateContributions(events, contributionData);
        const contributionLevels = this.calculateContributionLevels(contributionData);
        const totalStars = this.calculateTotalStars(repos);
        const totalForks = this.calculateTotalForks(repos);
        const accountAge = this.calculateAccountAge(accountCreatedAt);
        const busiestDay = this.calculateBusiestDay(contributionData);
        const consistency = this.calculateConsistency(contributionData);
        const weekendRatio = this.calculateWeekendRatio(activityByDay);
        const longestStreak = contributionData
            ? this.calculateStreakFromCalendar(contributionData.contributionCalendar)
            : this.calculateStreakFromEvents(events);
        const rankPercentile = this.calculateRankPercentile(contributions.totalContributions);
        return {
            topLanguages, topRepos, activityByDay, mostActiveDay, mostActiveMonth,
            mostActiveHour, ...contributions, totalStars, totalForks, contributionLevels, longestStreak,
            accountAge, busiestDay, consistency, weekendRatio, rankPercentile
        };
    }
}

// =============================================================================
// PERSONALITY CALCULATOR
// =============================================================================

class PersonalityCalculator {
    static BACKEND_LANGUAGES = ['Python', 'Go', 'Rust', 'Java', 'C#', 'PHP', 'Ruby', 'C', 'C++'];
    static FRONTEND_LANGUAGES = ['JavaScript', 'TypeScript', 'Vue', 'Svelte', 'CSS', 'HTML'];
    static DATA_LANGUAGES = ['Python', 'R', 'Jupyter Notebook', 'Julia'];
    static MOBILE_LANGUAGES = ['Swift', 'Kotlin', 'Dart'];
    static DEVOPS_LANGUAGES = ['Shell', 'Dockerfile', 'PowerShell'];

    static TEXTS = {
        es: {
            timeStyles: { morning: 'Madrugador', afternoon: 'Vespertino', night: 'Nocturno', lateNight: 'Insomne' },
            openSource: 'Open Source',
            machine: 'Maquina',
            unstoppable: 'Imparable',
            descriptions: {
                'Backend Nocturno': 'Los servidores no duermen, tu tampoco',
                'Backend Madrugador': 'El codigo mas limpio se escribe con cafe',
                'Frontend Nocturno': 'Pixeles perfectos bajo la luna',
                'Frontend Madrugador': 'CSS antes del desayuno',
                'Full Stack Nocturno': 'De la DB al DOM sin pestanear',
                'Full Stack Madrugador': 'Dominas ambos mundos antes de las 9',
                'Data Nocturno': 'Los datos revelan sus secretos de noche',
                'DevOps Insomne': 'Los pipelines nunca paran, tu tampoco',
                'Mobile Vespertino': 'Apps que brillan al atardecer',
                'default_high': 'Productividad imparable',
                'default_low': 'Cada linea cuenta'
            },
            achievements: {
                thousandCommits: { title: 'Mil Commits', desc: '+1000 contribuciones' },
                fiveHundred: { title: 'Medio Millar', desc: '+500 contribuciones' },
                unstoppable: { title: 'Imparable', desc: '+100 dias de racha' },
                fireStreak: { title: 'Racha de Fuego', desc: 'dias seguidos' },
                rockstar: { title: 'Estrella de Rock', desc: 'estrellas' },
                risingStar: { title: 'Estrella Naciente', desc: 'estrellas' },
                prMachine: { title: 'PR Machine', desc: 'Pull Requests' },
                codeReviewer: { title: 'Mentor del Codigo', desc: 'reviews' },
                polyglot: { title: 'Poliglota', desc: 'lenguajes' },
                influencer: { title: 'Influencer', desc: 'forks' },
                legend: { title: 'Leyenda', desc: 'anos en GitHub' },
                veteran: { title: 'Veterano', desc: 'anos en GitHub' },
                consistencyKing: { title: 'Rey de la Constancia', desc: 'de dias activos' },
                weekendWarrior: { title: 'Guerrero de Fin de Semana', desc: 'de contribuciones en fin de semana' }
            }
        },
        en: {
            timeStyles: { morning: 'Early Bird', afternoon: 'Afternoon', night: 'Night Owl', lateNight: 'Insomniac' },
            openSource: 'Open Source',
            machine: 'Machine',
            unstoppable: 'Unstoppable',
            descriptions: {
                'Backend Night Owl': 'Servers never sleep, neither do you',
                'Backend Early Bird': 'The cleanest code is written with coffee',
                'Frontend Night Owl': 'Perfect pixels under the moon',
                'Frontend Early Bird': 'CSS before breakfast',
                'Full Stack Night Owl': 'From DB to DOM without blinking',
                'Full Stack Early Bird': 'You master both worlds before 9am',
                'Data Night Owl': 'Data reveals its secrets at night',
                'DevOps Insomniac': 'Pipelines never stop, neither do you',
                'Mobile Afternoon': 'Apps that shine at sunset',
                'default_high': 'Unstoppable productivity',
                'default_low': 'Every line counts'
            },
            achievements: {
                thousandCommits: { title: 'Thousand Commits', desc: '+1000 contributions' },
                fiveHundred: { title: 'Half Thousand', desc: '+500 contributions' },
                unstoppable: { title: 'Unstoppable', desc: '+100 day streak' },
                fireStreak: { title: 'Fire Streak', desc: 'consecutive days' },
                rockstar: { title: 'Rockstar', desc: 'stars' },
                risingStar: { title: 'Rising Star', desc: 'stars' },
                prMachine: { title: 'PR Machine', desc: 'Pull Requests' },
                codeReviewer: { title: 'Code Mentor', desc: 'reviews' },
                polyglot: { title: 'Polyglot', desc: 'languages' },
                influencer: { title: 'Influencer', desc: 'forks' },
                legend: { title: 'Legend', desc: 'years on GitHub' },
                veteran: { title: 'Veteran', desc: 'years on GitHub' },
                consistencyKing: { title: 'Consistency King', desc: 'of active days' },
                weekendWarrior: { title: 'Weekend Warrior', desc: 'of weekend contributions' }
            }
        }
    };

    static calculatePersonality(mainLanguage, activeHour, prs, contributions, streak, lang = 'es') {
        const texts = this.TEXTS[lang] || this.TEXTS.es;
        const timeStyle = this.getTimeStyle(activeHour, lang);
        const langStyle = this.getLanguageStyle(mainLanguage);
        let title = `${langStyle} ${timeStyle}`;
        if (prs > 50) title = `${texts.openSource} ${timeStyle}`;
        if (contributions > 2000) title = `${texts.machine} ${langStyle}`;
        if (streak > 100) title = `${langStyle} ${texts.unstoppable}`;
        return { title, description: this.getDescription(langStyle, timeStyle, contributions, lang) };
    }

    static getTimeStyle(activeHour, lang = 'es') {
        const texts = this.TEXTS[lang] || this.TEXTS.es;
        if (activeHour?.includes('Manana') || activeHour?.includes('Morning')) return texts.timeStyles.morning;
        if (activeHour?.includes('Tarde') || activeHour?.includes('Afternoon')) return texts.timeStyles.afternoon;
        if (activeHour?.includes('Noche') || activeHour?.includes('Evening')) return texts.timeStyles.night;
        if (activeHour?.includes('Madrugada') || activeHour?.includes('Night')) return texts.timeStyles.lateNight;
        return texts.timeStyles.morning;
    }

    static getLanguageStyle(mainLanguage) {
        if (this.BACKEND_LANGUAGES.includes(mainLanguage) && !this.FRONTEND_LANGUAGES.includes(mainLanguage)) return 'Backend';
        if (this.FRONTEND_LANGUAGES.includes(mainLanguage)) return this.BACKEND_LANGUAGES.some(l => l === mainLanguage) ? 'Full Stack' : 'Frontend';
        if (this.DATA_LANGUAGES.includes(mainLanguage)) return 'Data';
        if (this.MOBILE_LANGUAGES.includes(mainLanguage)) return 'Mobile';
        if (this.DEVOPS_LANGUAGES.includes(mainLanguage)) return 'DevOps';
        return 'Versatile';
    }

    static getDescription(langStyle, timeStyle, contributions, lang = 'es') {
        const texts = this.TEXTS[lang] || this.TEXTS.es;
        const key = `${langStyle} ${timeStyle}`;
        return texts.descriptions[key] || (contributions > 500 ? texts.descriptions.default_high : texts.descriptions.default_low);
    }

    static calculateAchievements(stats, lang = 'es') {
        const achievements = [];
        const texts = (this.TEXTS[lang] || this.TEXTS.es).achievements;
        const {
            totalContributions, longestStreak, totalStars, totalPRs, totalReviews, numLanguages, totalForks,
            accountAge = 0, consistency = 0, weekendRatio = 0
        } = stats;

        if (totalContributions >= 1000) {
            achievements.push({ id: 'thousand-commits', title: texts.thousandCommits.title, description: texts.thousandCommits.desc, icon: 'fire', color: 'orange' });
        } else if (totalContributions >= 500) {
            achievements.push({ id: 'five-hundred', title: texts.fiveHundred.title, description: texts.fiveHundred.desc, icon: 'fire', color: 'yellow' });
        }

        if (longestStreak >= 100) {
            achievements.push({ id: 'unstoppable', title: texts.unstoppable.title, description: texts.unstoppable.desc, icon: 'lightning', color: 'purple' });
        } else if (longestStreak >= 30) {
            achievements.push({ id: 'streak-fire', title: texts.fireStreak.title, description: `${longestStreak} ${texts.fireStreak.desc}`, icon: 'lightning', color: 'orange' });
        }

        if (totalStars >= 100) {
            achievements.push({ id: 'rockstar', title: texts.rockstar.title, description: `${totalStars} ${texts.rockstar.desc}`, icon: 'star', color: 'yellow' });
        } else if (totalStars >= 10) {
            achievements.push({ id: 'rising-star', title: texts.risingStar.title, description: `${totalStars} ${texts.risingStar.desc}`, icon: 'star', color: 'cyan' });
        }

        if (totalPRs >= 50) {
            achievements.push({ id: 'pr-machine', title: texts.prMachine.title, description: `${totalPRs} ${texts.prMachine.desc}`, icon: 'code', color: 'green' });
        }

        if (totalReviews >= 50) {
            achievements.push({ id: 'code-reviewer', title: texts.codeReviewer.title, description: `${totalReviews} ${texts.codeReviewer.desc}`, icon: 'check', color: 'cyan' });
        }

        if (numLanguages >= 5) {
            achievements.push({ id: 'polyglot', title: texts.polyglot.title, description: `${numLanguages} ${texts.polyglot.desc}`, icon: 'globe', color: 'purple' });
        }

        if (totalForks >= 50) {
            achievements.push({ id: 'influencer', title: texts.influencer.title, description: `${totalForks} ${texts.influencer.desc}`, icon: 'share', color: 'pink' });
        }

        if (accountAge >= 10) {
            achievements.push({ id: 'legend', title: texts.legend.title, description: `${accountAge} ${texts.legend.desc}`, icon: 'star', color: 'yellow' });
        } else if (accountAge >= 5) {
            achievements.push({ id: 'veteran', title: texts.veteran.title, description: `${accountAge} ${texts.veteran.desc}`, icon: 'star', color: 'orange' });
        }

        if (consistency >= 50) {
            achievements.push({ id: 'consistency-king', title: texts.consistencyKing.title, description: `${consistency}% ${texts.consistencyKing.desc}`, icon: 'check', color: 'green' });
        }

        if (weekendRatio >= 40) {
            achievements.push({ id: 'weekend-warrior', title: texts.weekendWarrior.title, description: `${weekendRatio}% ${texts.weekendWarrior.desc}`, icon: 'lightning', color: 'pink' });
        }

        return achievements;
    }
}

// =============================================================================
// EXPORT SERVICE
// =============================================================================

class ExportService {
    static async downloadCard(username) {
        const element = document.getElementById('export-card');
        if (!element) {
            console.error('Export card element not found');
            return;
        }
        try {
            const canvas = await html2canvas(element, {
                backgroundColor: '#0d1117',
                scale: 2,
                useCORS: true,
                allowTaint: true,
                logging: false,
                onclone: (clonedDoc) => this.prepareExportElement(clonedDoc)
            });
            this.downloadCanvas(canvas, `github-wrapped-${username}-2025.png`);
        } catch (error) {
            console.error('Error generating image:', error);
            alert('Error al generar la imagen. Por favor, intenta de nuevo.');
        }
    }

    static async downloadStory(username) {
        const card = document.getElementById('export-card');
        if (!card) {
            console.error('Export card element not found');
            return;
        }
        try {
            const storyContainer = this.createStoryContainer();
            const clone = card.cloneNode(true);
            clone.style.cssText = 'max-width: 100%; transform: scale(1.2); background: #0d1117;';
            this.prepareClonedElement(clone);
            storyContainer.appendChild(clone);
            document.body.appendChild(storyContainer);
            const canvas = await html2canvas(storyContainer, {
                scale: 1,
                backgroundColor: '#0d1117',
                useCORS: true,
                logging: false,
                width: 1080,
                height: 1920
            });
            document.body.removeChild(storyContainer);
            this.downloadCanvas(canvas, `github-wrapped-2025-story-${username}.png`);
        } catch (error) {
            console.error('Error generating story:', error);
            alert('Error al generar la story. Por favor, intenta de nuevo.');
        }
    }

    static createStoryContainer() {
        const container = document.createElement('div');
        container.style.cssText = `
            position: fixed; left: -9999px; top: 0; width: 1080px; height: 1920px;
            background: #0d1117; display: flex; flex-direction: column;
            justify-content: center; align-items: center; padding: 60px 40px;
        `;
        return container;
    }

    static prepareExportElement(clonedDoc) {
        const exportCard = clonedDoc.getElementById('export-card');
        if (exportCard) {
            exportCard.style.background = '#0d1117';
            exportCard.style.border = 'none';
        }
        clonedDoc.querySelectorAll('.gradient-text').forEach(el => {
            el.style.color = '#c084fc';
            el.style.background = 'none';
            el.style.webkitTextFillColor = '#c084fc';
        });
        clonedDoc.querySelectorAll('.glass').forEach(el => {
            el.style.background = 'rgba(22, 27, 34, 0.95)';
            el.style.backdropFilter = 'none';
        });
        clonedDoc.querySelectorAll('.flex.items-center').forEach(el => {
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.verticalAlign = 'middle';
        });
        clonedDoc.querySelectorAll('.flex.items-center svg').forEach(el => {
            el.style.verticalAlign = 'middle';
            el.style.display = 'inline-block';
            el.style.flexShrink = '0';
        });
    }

    static prepareClonedElement(clone) {
        clone.querySelectorAll('.glass').forEach(el => {
            el.style.background = 'rgba(22, 27, 34, 0.95)';
            el.style.backdropFilter = 'none';
        });
        clone.querySelectorAll('.gradient-text').forEach(el => {
            el.style.color = '#c084fc';
            el.style.background = 'none';
        });
        clone.querySelectorAll('.flex.items-center').forEach(el => {
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.verticalAlign = 'middle';
        });
        clone.querySelectorAll('.flex.items-center svg').forEach(el => {
            el.style.verticalAlign = 'middle';
            el.style.display = 'inline-block';
            el.style.flexShrink = '0';
        });
    }

    static downloadCanvas(canvas, filename) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

// =============================================================================
// SOCIAL SHARE SERVICE
// =============================================================================

class SocialShareService {
    static shareOnTwitter(stats) {
        const personality = stats?.devPersonality?.title || 'Developer';
        const language = stats?.topLanguages?.[0]?.name || 'N/A';
        const rankLine = stats?.rankPercentile ? `\nTop ${stats.rankPercentile}% of developers` : '';
        const text = `My #GitHubWrapped 2025:\n\nPersonality: ${personality}\n${stats?.totalContributions || 0} contributions\nLanguage: ${language}\n${stats?.longestStreak || 0} day streak${rankLine}\n\nDiscover your year in code:`;
        const url = encodeURIComponent(window.location.href);
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank', 'width=550,height=420');
    }

    static shareOnLinkedIn(stats) {
        const rankLine = stats?.rankPercentile ? `\nTop ${stats.rankPercentile}% of developers this year` : '';
        const text = `My GitHub Wrapped 2025\n\n${stats?.totalContributions || 0} contributions\n${stats?.totalCommits || 0} commits\n${stats?.longestStreak || 0} day streak${rankLine}\nPersonality: ${stats?.devPersonality?.title || 'Developer'}\n\n#GitHubWrapped #Developer`;
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(text)}`, '_blank');
    }
}

// =============================================================================
// ALPINE.JS COMPONENT
// =============================================================================

function githubWrapped() {
    const currentYear = new Date().getFullYear();
    return {
        username: '',
        token: '',
        showTokenInput: false,
        showToken: false,
        loading: false,
        error: '',
        data: null,
        currentSlide: 0,
        totalSlides: CONFIG.TOTAL_SLIDES,
        animatedCommits: 0,
        
        // Language: 'es' or 'en'
        lang: 'es',
        
        // Display mode: 'terminal' or 'normal'
        displayMode: 'terminal',
        
        // Year settings
        selectedYear: currentYear,
        currentYear: currentYear,
        showAdvancedSettings: false,
        availableYears: Array.from({length: 10}, (_, i) => currentYear - i),
        customDateRange: false,
        startDate: `${currentYear}-01-01`,
        endDate: `${currentYear}-12-31`,
        
        // Terminal typing state
        terminalText: '',
        terminalOutput: '',
        terminalShowResult: false,
        terminalTypingInterval: null,
        
        // Translation helper
        t(key) {
            return TRANSLATIONS[this.lang]?.[key] || TRANSLATIONS['es'][key] || key;
        },
        
        // Get terminal commands with current language
        getTerminalCommands() {
            const t = TRANSLATIONS[this.lang];
            return {
                1: { cmd: t.cmdWhoami, output: '' },
                2: { cmd: t.cmdCountContribs, output: t.outputCounting },
                3: { cmd: t.cmdAnalyzeLanguages, output: t.outputAnalyzingLangs },
                4: { cmd: t.cmdListRepos, output: t.outputLoadingRepos },
                5: { cmd: t.cmdAnalyzePattern, output: t.outputAnalyzingPattern },
                6: { cmd: t.cmdActivityStats, output: t.outputCalculatingRhythm },
                7: { cmd: t.cmdAnalyzePersonality, output: t.outputProcessingProfile },
                8: { cmd: t.cmdExportSummary, output: t.outputGeneratingSummary }
            };
        },
        
        // Get translated day name
        getDayName(englishDay) {
            return TRANSLATIONS[this.lang].days[englishDay] || englishDay;
        },
        
        // Get translated month name
        getMonthName(monthIndex) {
            return TRANSLATIONS[this.lang].months[monthIndex] || '';
        },
        
        // Set language
        setLang(newLang) {
            this.lang = newLang;
            localStorage.setItem('github-wrapped-lang', newLang);
        },
        
        // Initialize language from localStorage
        initLang() {
            const savedLang = localStorage.getItem('github-wrapped-lang');
            if (savedLang && TRANSLATIONS[savedLang]) {
                this.lang = savedLang;
            }
        },
        
        // Update date range when year changes
        updateDateRange() {
            if (!this.customDateRange) {
                this.startDate = `${this.selectedYear}-01-01`;
                this.endDate = `${this.selectedYear}-12-31`;
            }
        },
        
        // Get date range for API calls
        getDateRange() {
            if (this.customDateRange) {
                return { startDate: this.startDate, endDate: this.endDate };
            }
            return {
                startDate: `${this.selectedYear}-01-01`,
                endDate: `${this.selectedYear}-12-31`
            };
        },

        getCacheKey() {
            return `gh-wrapped-${this.username}-${this.selectedYear}`;
        },

        getCachedData() {
            try {
                const cached = localStorage.getItem(this.getCacheKey());
                if (cached) {
                    const { data, timestamp } = JSON.parse(cached);
                    // Cache valid for 1 hour
                    if (Date.now() - timestamp < 3600000) {
                        return data;
                    }
                }
            } catch (e) {
                console.warn('Cache read error:', e);
            }
            return null;
        },

        setCachedData(data) {
            try {
                localStorage.setItem(this.getCacheKey(), JSON.stringify({
                    data,
                    timestamp: Date.now()
                }));
            } catch (e) {
                console.warn('Cache write error:', e);
            }
        },

        async fetchData() {
            if (!this.username.trim() && !this.token.trim()) {
                this.error = this.t('errorNoUser');
                return;
            }
            
            // Check cache first (only for username, not token)
            if (this.username.trim() && !this.token.trim()) {
                const cached = this.getCachedData();
                if (cached) {
                    this.data = cached;
                    this.currentSlide = 1;
                    this.startTerminalTyping(1);
                    return;
                }
            }
            
            this.loading = true;
            this.error = '';
            try {
                const api = new GitHubAPIService(this.token);
                if (this.token && !this.username.trim()) {
                    const authUser = await api.getAuthenticatedUser();
                    this.username = authUser.login;
                }
                const { startDate, endDate } = this.getDateRange();
                const { user, repos, events, contributions } = await api.getAllUserData(this.username, startDate, endDate);
                const stats = this.processStats(repos, events, contributions, user.created_at);
                this.data = { user, repos, events, stats, hasToken: !!this.token, year: this.selectedYear };
                
                // Cache data (only for public queries without token)
                if (!this.token) {
                    this.setCachedData(this.data);
                }
                
                this.currentSlide = 1;
                // Start terminal typing for slide 1
                this.startTerminalTyping(1);
            } catch (err) {
                this.error = err.message || this.t('errorGeneric');
                console.error('Error:', err);
            } finally {
                this.loading = false;
            }
        },

        processStats(repos, events, contributionData, accountCreatedAt) {
            const baseStats = StatsProcessor.processAll(repos, events, contributionData, this.lang, accountCreatedAt);
            const devPersonality = PersonalityCalculator.calculatePersonality(
                baseStats.topLanguages[0]?.name,
                baseStats.mostActiveHour,
                baseStats.totalPRs,
                baseStats.totalContributions,
                baseStats.longestStreak,
                this.lang
            );
            const achievements = PersonalityCalculator.calculateAchievements({
                totalContributions: baseStats.totalContributions,
                longestStreak: baseStats.longestStreak,
                totalStars: baseStats.totalStars,
                totalPRs: baseStats.totalPRs,
                totalReviews: baseStats.totalReviews,
                numLanguages: baseStats.topLanguages.length,
                totalForks: baseStats.totalForks,
                accountAge: baseStats.accountAge,
                consistency: baseStats.consistency,
                weekendRatio: baseStats.weekendRatio
            }, this.lang);
            const funFacts = this.generateFunFacts(baseStats);
            return { ...baseStats, devPersonality, achievements, funFacts };
        },

        generateFunFacts(stats) {
            const facts = [];
            const isEs = this.lang === 'es';
            
            // Commits per day average
            const avgPerDay = (stats.totalContributions / 365).toFixed(1);
            if (avgPerDay > 0) {
                facts.push(isEs 
                    ? `Promedio de ${avgPerDay} contribuciones por dia`
                    : `Average of ${avgPerDay} contributions per day`);
            }
            
            // Coffee equivalent (1 commit = 0.5 coffees)
            const coffees = Math.round(stats.totalContributions * 0.5);
            if (coffees > 0) {
                facts.push(isEs 
                    ? `Equivalente a ${coffees} tazas de cafe`
                    : `Equivalent to ${coffees} cups of coffee`);
            }
            
            // Lines of code estimate (avg 50 lines per commit)
            const linesEstimate = stats.totalCommits * 50;
            if (linesEstimate > 1000) {
                const formatted = linesEstimate > 10000 
                    ? `${(linesEstimate / 1000).toFixed(0)}k` 
                    : linesEstimate.toLocaleString();
                facts.push(isEs 
                    ? `~${formatted} lineas de codigo escritas`
                    : `~${formatted} lines of code written`);
            }
            
            // Time coding estimate (5 min per contribution)
            const hoursEstimate = Math.round((stats.totalContributions * 5) / 60);
            if (hoursEstimate > 10) {
                facts.push(isEs
                    ? `~${hoursEstimate} horas codeando`
                    : `~${hoursEstimate} hours coding`);
            }

            // Weekend vs weekday ratio
            if (stats.weekendRatio > 0) {
                facts.push(isEs
                    ? `${stats.weekendRatio}% de tus contribuciones fueron en fin de semana`
                    : `${stats.weekendRatio}% of your contributions happened on weekends`);
            }

            // Busiest single day
            if (stats.busiestDay) {
                facts.push(isEs
                    ? `Tu mejor dia: ${stats.busiestDay.count} contribuciones el ${stats.busiestDay.date}`
                    : `Your best day: ${stats.busiestDay.count} contributions on ${stats.busiestDay.date}`);
            }

            return facts.slice(0, 3);
        },

        animateCommitCount() {
            const target = this.data?.stats?.totalContributions || 0;
            const increment = target / CONFIG.ANIMATION_STEPS;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    this.animatedCommits = target;
                    clearInterval(timer);
                } else {
                    this.animatedCommits = Math.floor(current);
                }
            }, CONFIG.ANIMATION_DURATION / CONFIG.ANIMATION_STEPS);
        },

        startTerminalTyping(slideNumber) {
            // In normal mode, show everything immediately
            if (this.displayMode === 'normal') {
                this.terminalShowResult = true;
                if (slideNumber === 2) this.animateCommitCount();
                return;
            }
            
            // Clear previous typing
            if (this.terminalTypingInterval) {
                clearInterval(this.terminalTypingInterval);
            }
            
            const commands = this.getTerminalCommands();
            const cmdData = commands[slideNumber];
            if (!cmdData) return;
            
            // Reset state
            this.terminalText = '';
            this.terminalOutput = '';
            this.terminalShowResult = false;
            
            const fullCommand = cmdData.cmd;
            let charIndex = 0;
            
            // Small delay before starting to type
            setTimeout(() => {
                // Type the command character by character
                this.terminalTypingInterval = setInterval(() => {
                    if (charIndex < fullCommand.length) {
                        this.terminalText += fullCommand[charIndex];
                        charIndex++;
                    } else {
                        clearInterval(this.terminalTypingInterval);
                        // Show output after typing completes
                        setTimeout(() => {
                            this.terminalOutput = '> ' + cmdData.output;
                            // Show result after output
                            setTimeout(() => {
                                this.terminalShowResult = true;
                                if (slideNumber === 2) this.animateCommitCount();
                            }, 250);
                        }, 120);
                    }
                }, 28); // Speed of typing
            }, 180); // Initial delay before typing starts
        },
        
        setDisplayMode(mode) {
            this.displayMode = mode;
        },

        nextSlide() {
            if (this.currentSlide < this.totalSlides) {
                this.currentSlide++;
                this.startTerminalTyping(this.currentSlide);
            }
        },

        prevSlide() {
            if (this.currentSlide > 1) {
                this.currentSlide--;
                this.startTerminalTyping(this.currentSlide);
            }
        },

        goToSlide(slide) {
            this.currentSlide = slide;
            this.startTerminalTyping(slide);
        },

        reset() {
            this.currentSlide = 0;
            this.data = null;
            this.error = '';
            this.animatedCommits = 0;
        },

        async downloadCard() {
            await ExportService.downloadCard(this.username);
        },

        async downloadStory() {
            await ExportService.downloadStory(this.username);
        },

        shareOnTwitter() {
            SocialShareService.shareOnTwitter(this.data?.stats);
        },

        shareOnLinkedIn() {
            SocialShareService.shareOnLinkedIn(this.data?.stats);
        },

        shareOnWhatsApp() {
            const stats = this.data?.stats;
            const year = this.selectedYear;
            const username = this.data?.user?.login || this.username;
            const rankLine = stats?.rankPercentile
                ? (this.lang === 'es' ? ` (top ${stats.rankPercentile}% de devs)` : ` (top ${stats.rankPercentile}% of devs)`)
                : '';
            const text = this.lang === 'es'
                ? `Mi GitHub Wrapped ${year}: ${stats?.totalContributions || 0} contribuciones${rankLine}, lenguaje favorito: ${stats?.topLanguages?.[0]?.name || 'N/A'}. Descubre el tuyo en`
                : `My GitHub Wrapped ${year}: ${stats?.totalContributions || 0} contributions${rankLine}, favorite language: ${stats?.topLanguages?.[0]?.name || 'N/A'}. Discover yours at`;
            const url = 'https://alexbrea.github.io/github-wrapper/';
            window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
        },

        init() {
            // Initialize language from localStorage
            this.initLang();
            
            document.addEventListener('keydown', (e) => {
                if (this.currentSlide > 0 && this.data) {
                    if (e.key === 'ArrowRight' || e.key === ' ') {
                        e.preventDefault();
                        this.nextSlide();
                    } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        this.prevSlide();
                    } else if (e.key === 'Escape') {
                        this.reset();
                    }
                }
            });

            let touchStartX = 0;
            document.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            document.addEventListener('touchend', (e) => {
                const diff = touchStartX - e.changedTouches[0].screenX;
                if (Math.abs(diff) > CONFIG.SWIPE_THRESHOLD && this.currentSlide > 0 && this.data) {
                    diff > 0 ? this.nextSlide() : this.prevSlide();
                }
            }, { passive: true });
        }
    };
}

