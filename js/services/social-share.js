/**
 * Social Share Service
 * Handles sharing functionality for social media platforms
 * @module services/social-share
 */

/**
 * Service class for social media sharing
 */
export class SocialShareService {
    /**
     * Shares content on Twitter/X
     * @param {Object} stats - User statistics object
     * @param {Object} stats.devPersonality - Personality data
     * @param {number} stats.totalContributions - Total contributions
     * @param {Array} stats.topLanguages - Top languages array
     * @param {number} stats.longestStreak - Longest streak in days
     */
    static shareOnTwitter(stats) {
        const personality = stats?.devPersonality?.title || 'Developer';
        const language = stats?.topLanguages?.[0]?.name || 'N/A';
        
        const text = [
            'My #GitHubWrapped 2025:',
            '',
            `Personality: ${personality}`,
            `${stats?.totalContributions || 0} contributions`,
            `Language: ${language}`,
            `${stats?.longestStreak || 0} day streak`,
            '',
            'Discover your year in code:'
        ].join('\n');

        const url = encodeURIComponent(window.location.href);
        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;

        window.open(tweetUrl, '_blank', 'width=550,height=420');
    }

    /**
     * Shares content on LinkedIn
     * @param {Object} stats - User statistics object
     * @param {number} stats.totalContributions - Total contributions
     * @param {number} stats.totalCommits - Total commits
     * @param {number} stats.longestStreak - Longest streak in days
     * @param {Object} stats.devPersonality - Personality data
     */
    static shareOnLinkedIn(stats) {
        const text = [
            'My GitHub Wrapped 2025',
            '',
            `${stats?.totalContributions || 0} contributions`,
            `${stats?.totalCommits || 0} commits`,
            `${stats?.longestStreak || 0} day streak`,
            `Personality: ${stats?.devPersonality?.title || 'Developer'}`,
            '',
            '#GitHubWrapped #Developer'
        ].join('\n');

        const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(text)}`;
        
        window.open(url, '_blank');
    }

    /**
     * Copies share text to clipboard
     * @param {Object} stats - User statistics object
     * @returns {Promise<boolean>} Success status
     */
    static async copyToClipboard(stats) {
        const text = [
            'My GitHub Wrapped 2025',
            '',
            `Personality: ${stats?.devPersonality?.title || 'Developer'}`,
            `${stats?.totalContributions || 0} contributions`,
            `${stats?.longestStreak || 0} day streak`,
            '',
            'Check yours at: ' + window.location.href
        ].join('\n');

        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
            return false;
        }
    }
}

