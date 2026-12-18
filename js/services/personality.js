/**
 * Personality Calculator Service
 * Calculates developer personality and achievements
 * @module services/personality
 */

/**
 * Service class for calculating developer personality and achievements
 */
export class PersonalityCalculator {
    static BACKEND_LANGUAGES = ['Python', 'Go', 'Rust', 'Java', 'C#', 'PHP', 'Ruby', 'C', 'C++'];
    static FRONTEND_LANGUAGES = ['JavaScript', 'TypeScript', 'Vue', 'Svelte', 'CSS', 'HTML'];
    static DATA_LANGUAGES = ['Python', 'R', 'Jupyter Notebook', 'Julia'];
    static MOBILE_LANGUAGES = ['Swift', 'Kotlin', 'Dart'];
    static DEVOPS_LANGUAGES = ['Shell', 'Dockerfile', 'PowerShell'];

    /**
     * Calculates developer personality based on activity data
     * @param {string} mainLanguage - Primary programming language
     * @param {string} activeHour - Most active hour description
     * @param {number} prs - Number of pull requests
     * @param {number} contributions - Total contributions
     * @param {number} streak - Longest streak
     * @returns {Object} Personality data with title and description
     */
    static calculatePersonality(mainLanguage, activeHour, prs, contributions, streak) {
        const timeStyle = this.getTimeStyle(activeHour);
        const langStyle = this.getLanguageStyle(mainLanguage);
        let title = `${langStyle} ${timeStyle}`;

        // Special modifiers based on exceptional metrics
        if (prs > 50) {
            title = `Open Source ${timeStyle}`;
        }
        if (contributions > 2000) {
            title = `Machine ${langStyle}`;
        }
        if (streak > 100) {
            title = `${langStyle} Unstoppable`;
        }

        return {
            title,
            description: this.getDescription(langStyle, timeStyle, contributions)
        };
    }

    /**
     * Determines time-based coding style
     * @param {string} activeHour - Most active hour description
     * @returns {string} Time style label
     */
    static getTimeStyle(activeHour) {
        if (activeHour?.includes('Morning')) return 'Early Bird';
        if (activeHour?.includes('Afternoon')) return 'Afternoon';
        if (activeHour?.includes('Evening')) return 'Night Owl';
        if (activeHour?.includes('Night')) return 'Insomniac';
        return '';
    }

    /**
     * Determines language-based development style
     * @param {string} mainLanguage - Primary programming language
     * @returns {string} Development style label
     */
    static getLanguageStyle(mainLanguage) {
        if (this.BACKEND_LANGUAGES.includes(mainLanguage) &&
            !this.FRONTEND_LANGUAGES.includes(mainLanguage)) {
            return 'Backend';
        }
        if (this.FRONTEND_LANGUAGES.includes(mainLanguage)) {
            return this.BACKEND_LANGUAGES.some(l => l === mainLanguage)
                ? 'Full Stack'
                : 'Frontend';
        }
        if (this.DATA_LANGUAGES.includes(mainLanguage)) return 'Data';
        if (this.MOBILE_LANGUAGES.includes(mainLanguage)) return 'Mobile';
        if (this.DEVOPS_LANGUAGES.includes(mainLanguage)) return 'DevOps';
        return 'Versatile';
    }

    /**
     * Generates a description based on personality type
     * @param {string} langStyle - Language style
     * @param {string} timeStyle - Time style
     * @param {number} contributions - Total contributions
     * @returns {string} Personality description
     */
    static getDescription(langStyle, timeStyle, contributions) {
        const descriptions = {
            'Backend Night Owl': 'Servers never sleep, neither do you',
            'Backend Early Bird': 'The cleanest code is written with coffee',
            'Frontend Night Owl': 'Perfect pixels under the moonlight',
            'Frontend Early Bird': 'CSS before breakfast',
            'Full Stack Night Owl': 'From DB to DOM without blinking',
            'Full Stack Early Bird': 'Mastering both worlds before 9am',
            'Data Night Owl': 'Data reveals its secrets at night',
            'DevOps Insomniac': 'Pipelines never stop, neither do you',
            'Mobile Afternoon': 'Apps that shine at sunset',
        };

        return descriptions[`${langStyle} ${timeStyle}`] ||
            (contributions > 500 ? 'Unstoppable productivity' : 'Every line counts');
    }

    /**
     * Calculates unlocked achievements based on statistics
     * @param {Object} stats - User statistics
     * @param {number} stats.totalContributions - Total contributions
     * @param {number} stats.longestStreak - Longest contribution streak
     * @param {number} stats.totalStars - Total stars received
     * @param {number} stats.totalPRs - Total pull requests
     * @param {number} stats.totalReviews - Total code reviews
     * @param {number} stats.numLanguages - Number of languages used
     * @param {number} stats.totalForks - Total forks received
     * @param {number} [stats.accountAge] - Years on GitHub
     * @param {number} [stats.consistency] - Percentage of active days
     * @param {number} [stats.weekendRatio] - Percentage of weekend contributions
     * @returns {Array} Array of unlocked achievements
     */
    static calculateAchievements(stats) {
        const achievements = [];
        const {
            totalContributions,
            longestStreak,
            totalStars,
            totalPRs,
            totalReviews,
            numLanguages,
            totalForks,
            accountAge = 0,
            consistency = 0,
            weekendRatio = 0
        } = stats;

        // Contribution achievements
        if (totalContributions >= 1000) {
            achievements.push({
                id: 'thousand-commits',
                title: 'Thousand Commits',
                description: '+1000 contributions',
                icon: 'fire',
                color: 'orange'
            });
        } else if (totalContributions >= 500) {
            achievements.push({
                id: 'five-hundred',
                title: 'Half Thousand',
                description: '+500 contributions',
                icon: 'fire',
                color: 'yellow'
            });
        }

        // Streak achievements
        if (longestStreak >= 100) {
            achievements.push({
                id: 'unstoppable',
                title: 'Unstoppable',
                description: '+100 day streak',
                icon: 'lightning',
                color: 'purple'
            });
        } else if (longestStreak >= 30) {
            achievements.push({
                id: 'streak-fire',
                title: 'On Fire',
                description: `${longestStreak} day streak`,
                icon: 'lightning',
                color: 'orange'
            });
        }

        // Star achievements
        if (totalStars >= 100) {
            achievements.push({
                id: 'rockstar',
                title: 'Rock Star',
                description: `${totalStars} stars`,
                icon: 'star',
                color: 'yellow'
            });
        } else if (totalStars >= 10) {
            achievements.push({
                id: 'rising-star',
                title: 'Rising Star',
                description: `${totalStars} stars`,
                icon: 'star',
                color: 'cyan'
            });
        }

        // Pull request achievements
        if (totalPRs >= 50) {
            achievements.push({
                id: 'pr-machine',
                title: 'PR Machine',
                description: `${totalPRs} Pull Requests`,
                icon: 'code',
                color: 'green'
            });
        }

        // Code review achievements
        if (totalReviews >= 50) {
            achievements.push({
                id: 'code-reviewer',
                title: 'Code Mentor',
                description: `${totalReviews} reviews`,
                icon: 'check',
                color: 'cyan'
            });
        }

        // Language diversity achievements
        if (numLanguages >= 5) {
            achievements.push({
                id: 'polyglot',
                title: 'Polyglot',
                description: `${numLanguages} languages`,
                icon: 'globe',
                color: 'purple'
            });
        }

        // Fork achievements
        if (totalForks >= 50) {
            achievements.push({
                id: 'influencer',
                title: 'Influencer',
                description: `${totalForks} forks`,
                icon: 'share',
                color: 'pink'
            });
        }

        // Account age achievements
        if (accountAge >= 10) {
            achievements.push({
                id: 'legend',
                title: 'Legend',
                description: `${accountAge} years on GitHub`,
                icon: 'star',
                color: 'yellow'
            });
        } else if (accountAge >= 5) {
            achievements.push({
                id: 'veteran',
                title: 'Veteran',
                description: `${accountAge} years on GitHub`,
                icon: 'star',
                color: 'orange'
            });
        }

        // Consistency achievements
        if (consistency >= 50) {
            achievements.push({
                id: 'consistency-king',
                title: 'Consistency King',
                description: `${consistency}% active days`,
                icon: 'check',
                color: 'green'
            });
        }

        // Weekend achievements
        if (weekendRatio >= 40) {
            achievements.push({
                id: 'weekend-warrior',
                title: 'Weekend Warrior',
                description: `${weekendRatio}% weekend contributions`,
                icon: 'lightning',
                color: 'pink'
            });
        }

        return achievements;
    }
}

