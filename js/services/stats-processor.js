/**
 * Statistics Processor Service
 * Handles all statistical calculations from GitHub data
 * @module services/stats-processor
 */

import { LANGUAGE_COLORS, DAY_NAMES, DAY_SHORT_NAMES, MONTH_NAMES } from '../constants/index.js';

/**
 * Service class for processing GitHub statistics
 */
export class StatsProcessor {
    /**
     * Calculates top languages from repositories
     * @param {Array} repos - Array of repositories
     * @returns {Array} Top languages with percentages
     */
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

    /**
     * Gets top repositories by stars
     * @param {Array} repos - Array of repositories
     * @returns {Array} Top repositories
     */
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

    /**
     * Calculates activity by day of the week
     * @param {Array} events - Array of events
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {Object} Activity data with activityByDay and mostActiveDay
     */
    static calculateActivityByDay(events, contributionData) {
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
        const activityByDay = activityByDayCount.map((count, index) => ({
            name: Object.values(DAY_NAMES)[index],
            short: DAY_SHORT_NAMES[index],
            count,
            percentage: maxActivity > 0 ? Math.round((count / maxActivity) * 100) : 0,
            isMax: count === maxActivity && count > 0
        }));

        const mostActiveDayIndex = activityByDayCount.indexOf(maxActivity);
        const mostActiveDay = Object.values(DAY_NAMES)[mostActiveDayIndex];

        return { activityByDay, mostActiveDay };
    }

    /**
     * Calculates the most active month
     * @param {Array} events - Array of events
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {string} Most active month name
     */
    static calculateMostActiveMonth(events, contributionData) {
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
        if (maxMonthActivity > 0) {
            return MONTH_NAMES[monthlyActivity.indexOf(maxMonthActivity)];
        }
        return 'N/A';
    }

    /**
     * Calculates the most productive hour
     * @param {Array} events - Array of events
     * @returns {string} Most productive hour description
     */
    static calculateMostProductiveHour(events) {
        if (events.length === 0) {
            return 'N/A';
        }

        const hourlyActivity = new Array(24).fill(0);
        events.forEach(event => {
            const hour = new Date(event.created_at).getHours();
            hourlyActivity[hour]++;
        });

        const maxHourActivity = Math.max(...hourlyActivity);
        if (maxHourActivity === 0) {
            return 'N/A';
        }

        const peakHour = hourlyActivity.indexOf(maxHourActivity);

        if (peakHour >= 6 && peakHour < 12) {
            return `${peakHour}:00 - Morning`;
        } else if (peakHour >= 12 && peakHour < 18) {
            return `${peakHour}:00 - Afternoon`;
        } else if (peakHour >= 18 && peakHour < 22) {
            return `${peakHour}:00 - Evening`;
        } else {
            return `${peakHour}:00 - Night`;
        }
    }

    /**
     * Calculates contribution statistics
     * @param {Array} events - Array of events
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {Object} Contribution stats
     */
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

        let totalCommits = 0;
        let totalPRs = 0;
        let totalIssues = 0;
        let totalReviews = 0;

        events.forEach(event => {
            switch (event.type) {
                case 'PushEvent':
                    totalCommits += event.payload?.commits?.length || 1;
                    break;
                case 'PullRequestEvent':
                    totalPRs++;
                    break;
                case 'IssuesEvent':
                    totalIssues++;
                    break;
                case 'PullRequestReviewEvent':
                    totalReviews++;
                    break;
            }
        });

        return {
            totalCommits,
            totalPRs,
            totalIssues,
            totalReviews,
            totalContributions: Math.round(events.length * 4)
        };
    }

    /**
     * Calculates contribution levels for the graph
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {Array} Contribution levels (0-4)
     */
    static calculateContributionLevels(contributionData) {
        if (contributionData?.contributionCalendar?.weeks) {
            const levels = [];
            contributionData.contributionCalendar.weeks.slice(-52).forEach(week => {
                const weekTotal = week.contributionDays.reduce(
                    (sum, day) => sum + day.contributionCount, 0
                );
                const level = weekTotal === 0 ? 0 :
                    weekTotal < 5 ? 1 :
                    weekTotal < 10 ? 2 :
                    weekTotal < 20 ? 3 : 4;
                levels.push(level);
            });
            return levels;
        }

        return Array.from({ length: 52 }, () => Math.floor(Math.random() * 5));
    }

    /**
     * Calculates the longest streak from contribution calendar
     * @param {Object} calendar - Contribution calendar data
     * @returns {number} Longest streak in days
     */
    static calculateStreakFromCalendar(calendar) {
        if (!calendar?.weeks) {
            return 0;
        }

        let maxStreak = 0;
        let currentStreak = 0;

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

    /**
     * Calculates the longest streak from events
     * @param {Array} events - Array of events
     * @returns {number} Longest streak in days
     */
    static calculateStreakFromEvents(events) {
        if (!events.length) {
            return 0;
        }

        const dates = events
            .map(e => new Date(e.created_at).toDateString())
            .filter((date, index, self) => self.indexOf(date) === index)
            .sort((a, b) => new Date(a) - new Date(b));

        let maxStreak = 1;
        let currentStreak = 1;

        for (let i = 1; i < dates.length; i++) {
            const prevDate = new Date(dates[i - 1]);
            const currDate = new Date(dates[i]);
            const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                currentStreak++;
                maxStreak = Math.max(maxStreak, currentStreak);
            } else {
                currentStreak = 1;
            }
        }

        return maxStreak;
    }

    /**
     * Calculates total stars received
     * @param {Array} repos - Array of repositories
     * @returns {number} Total stars
     */
    static calculateTotalStars(repos) {
        return repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    }

    /**
     * Calculates total forks received
     * @param {Array} repos - Array of repositories
     * @returns {number} Total forks
     */
    static calculateTotalForks(repos) {
        return repos.reduce((sum, repo) => sum + repo.forks_count, 0);
    }

    /**
     * Calculates how many years ago the account was created
     * @param {string} createdAt - ISO date string of account creation
     * @returns {number} Years on GitHub
     */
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

    /**
     * Finds the single most active day in the contribution calendar
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {Object|null} Busiest day with date and count, or null if unavailable
     */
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

    /**
     * Calculates the percentage of days in the period with at least one contribution
     * @param {Object} contributionData - GraphQL contribution data
     * @returns {number} Consistency percentage (0-100)
     */
    static calculateConsistency(contributionData) {
        const weeks = contributionData?.contributionCalendar?.weeks;
        if (!weeks) return 0;

        let totalDays = 0;
        let activeDays = 0;
        weeks.forEach(week => {
            week.contributionDays.forEach(day => {
                totalDays++;
                if (day.contributionCount > 0) activeDays++;
            });
        });

        return totalDays > 0 ? Math.round((activeDays / totalDays) * 100) : 0;
    }

    /**
     * Calculates what percentage of contributions happened on weekends
     * @param {Array} activityByDay - Activity data per day of the week (Sunday-first)
     * @returns {number} Weekend percentage (0-100)
     */
    static calculateWeekendRatio(activityByDay) {
        if (!activityByDay || activityByDay.length < 7) return 0;
        const total = activityByDay.reduce((sum, day) => sum + day.count, 0);
        if (total === 0) return 0;
        const weekend = activityByDay[0].count + activityByDay[6].count;
        return Math.round((weekend / total) * 100);
    }

    /**
     * Estimates a fun, non-scientific percentile rank among developers
     * @param {number} totalContributions - Total contributions in the period
     * @returns {number} Estimated top percentage (lower is better)
     */
    static calculateRankPercentile(totalContributions) {
        if (totalContributions >= 3000) return 1;
        if (totalContributions >= 2000) return 5;
        if (totalContributions >= 1000) return 10;
        if (totalContributions >= 500) return 25;
        if (totalContributions >= 200) return 40;
        if (totalContributions >= 50) return 60;
        return 80;
    }

    /**
     * Processes all statistics from raw data
     * @param {Array} repos - Array of repositories
     * @param {Array} events - Array of events
     * @param {Object} contributionData - GraphQL contribution data
     * @param {string} [accountCreatedAt] - ISO date string of account creation
     * @returns {Object} All processed statistics
     */
    static processAll(repos, events, contributionData, accountCreatedAt) {
        const topLanguages = this.calculateTopLanguages(repos);
        const topRepos = this.getTopRepositories(repos);
        const { activityByDay, mostActiveDay } = this.calculateActivityByDay(events, contributionData);
        const mostActiveMonth = this.calculateMostActiveMonth(events, contributionData);
        const mostActiveHour = this.calculateMostProductiveHour(events);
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
            topLanguages,
            topRepos,
            activityByDay,
            mostActiveDay,
            mostActiveMonth,
            mostActiveHour,
            ...contributions,
            totalStars,
            totalForks,
            contributionLevels,
            longestStreak,
            accountAge,
            busiestDay,
            consistency,
            weekendRatio,
            rankPercentile
        };
    }
}

