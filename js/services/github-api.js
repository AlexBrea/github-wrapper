/**
 * GitHub API Service
 * Handles all interactions with the GitHub REST and GraphQL APIs
 * @module services/github-api
 */

import { CONFIG } from '../constants/index.js';

/**
 * Service class for GitHub API interactions
 */
export class GitHubAPIService {
    /**
     * Creates an instance of GitHubAPIService
     * @param {string} token - GitHub Personal Access Token (optional)
     */
    constructor(token = '') {
        this.token = token;
        this.baseUrl = CONFIG.GITHUB_API_URL;
    }

    /**
     * Gets the headers for API requests
     * @returns {Object} Headers object
     */
    getHeaders() {
        const headers = {
            'Accept': 'application/vnd.github.v3+json'
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    /**
     * Fetches the authenticated user
     * @returns {Promise<Object>} User data
     * @throws {Error} If token is invalid or request fails
     */
    async getAuthenticatedUser() {
        const response = await fetch(`${this.baseUrl}/user`, {
            headers: this.getHeaders()
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Invalid token. Please verify your token is correct.');
            }
            throw new Error('Failed to fetch authenticated user');
        }

        return response.json();
    }

    /**
     * Fetches user data by username
     * @param {string} username - GitHub username
     * @returns {Promise<Object>} User data
     * @throws {Error} If user not found or request fails
     */
    async getUser(username) {
        const response = await fetch(`${this.baseUrl}/users/${username}`, {
            headers: this.getHeaders()
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('User not found. Please verify the username.');
            }
            if (response.status === 401) {
                throw new Error('Invalid token. Please verify your token is correct.');
            }
            throw new Error('Failed to fetch user data');
        }

        return response.json();
    }

    /**
     * Fetches repositories for a user
     * @param {string} username - GitHub username
     * @returns {Promise<Array>} Array of repositories
     */
    async getRepositories(username) {
        const endpoint = this.token
            ? `${this.baseUrl}/user/repos?per_page=100&sort=updated&affiliation=owner`
            : `${this.baseUrl}/users/${username}/repos?per_page=100&sort=updated`;

        const response = await fetch(endpoint, {
            headers: this.getHeaders()
        });

        return response.json();
    }

    /**
     * Fetches public events for a user
     * @param {string} username - GitHub username
     * @returns {Promise<Array>} Array of events
     */
    async getEvents(username) {
        const response = await fetch(
            `${this.baseUrl}/users/${username}/events?per_page=100`,
            { headers: this.getHeaders() }
        );

        return response.json();
    }

    /**
     * Fetches contribution data using GraphQL API
     * @param {string} username - GitHub username
     * @returns {Promise<Object|null>} Contribution data or null if unavailable
     */
    async getContributions(username) {
        if (!this.token) {
            return null;
        }

        const query = `
            query($username: String!) {
                user(login: $username) {
                    contributionsCollection {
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
                body: JSON.stringify({
                    query,
                    variables: { username }
                })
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

    /**
     * Fetches all data for a user
     * @param {string} username - GitHub username
     * @returns {Promise<Object>} All user data
     */
    async getAllUserData(username) {
        const [user, repos, events] = await Promise.all([
            this.getUser(username),
            this.getRepositories(username),
            this.getEvents(username)
        ]);

        const contributions = await this.getContributions(username);

        return {
            user,
            repos,
            events,
            contributions
        };
    }
}

