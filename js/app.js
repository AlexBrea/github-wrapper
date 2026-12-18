/**
 * GitHub Wrapped 2025 - Main Application
 * 
 * A visual summary of your GitHub activity, inspired by Spotify Wrapped.
 * Built with Alpine.js and Tailwind CSS.
 * 
 * @module app
 * @version 1.0.0
 */

import { CONFIG } from './constants/index.js';
import { GitHubAPIService } from './services/github-api.js';
import { StatsProcessor } from './services/stats-processor.js';
import { PersonalityCalculator } from './services/personality.js';
import { ExportService } from './services/export.js';
import { SocialShareService } from './services/social-share.js';

/**
 * Main Alpine.js component factory
 * @returns {Object} Alpine.js component configuration
 */
function githubWrapped() {
    return {
        // State properties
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

        /**
         * Fetches and processes GitHub data for the user
         * @returns {Promise<void>}
         */
        async fetchData() {
            if (!this.username.trim() && !this.token.trim()) {
                this.error = 'Please enter your GitHub username or add your token';
                return;
            }

            this.loading = true;
            this.error = '';

            try {
                const api = new GitHubAPIService(this.token);

                // Resolve username from token if not provided
                if (this.token && !this.username.trim()) {
                    const authUser = await api.getAuthenticatedUser();
                    this.username = authUser.login;
                }

                // Fetch all user data
                const { user, repos, events, contributions } = await api.getAllUserData(this.username);

                // Process statistics
                const stats = this.processStats(repos, events, contributions, user.created_at);

                this.data = {
                    user,
                    repos,
                    events,
                    stats,
                    hasToken: !!this.token
                };

                this.currentSlide = 1;
                this.animateCommitCount();

            } catch (err) {
                this.error = err.message || 'Error loading data. Please try again.';
                console.error('Error:', err);
            } finally {
                this.loading = false;
            }
        },

        /**
         * Processes all statistics from raw GitHub data
         * @param {Array} repos - User repositories
         * @param {Array} events - User events
         * @param {Object} contributionData - GraphQL contribution data
         * @returns {Object} Processed statistics
         */
        processStats(repos, events, contributionData, accountCreatedAt) {
            const baseStats = StatsProcessor.processAll(repos, events, contributionData, accountCreatedAt);

            const devPersonality = PersonalityCalculator.calculatePersonality(
                baseStats.topLanguages[0]?.name,
                baseStats.mostActiveHour,
                baseStats.totalPRs,
                baseStats.totalContributions,
                baseStats.longestStreak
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
            });

            return {
                ...baseStats,
                devPersonality,
                achievements
            };
        },

        /**
         * Animates the contribution counter with easing
         */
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

        // Navigation methods
        
        /**
         * Advances to the next slide
         */
        nextSlide() {
            if (this.currentSlide < this.totalSlides) {
                this.currentSlide++;
                if (this.currentSlide === 2) {
                    this.animateCommitCount();
                }
            }
        },

        /**
         * Returns to the previous slide
         */
        prevSlide() {
            if (this.currentSlide > 1) {
                this.currentSlide--;
            }
        },

        /**
         * Jumps to a specific slide
         * @param {number} slide - Target slide number
         */
        goToSlide(slide) {
            this.currentSlide = slide;
            if (slide === 2) {
                this.animateCommitCount();
            }
        },

        // State management

        /**
         * Resets the application to initial state
         */
        reset() {
            this.currentSlide = 0;
            this.data = null;
            this.error = '';
            this.animatedCommits = 0;
        },

        // Export methods

        /**
         * Downloads the summary card as an image
         */
        async downloadCard() {
            await ExportService.downloadCard(this.username);
        },

        /**
         * Downloads the summary card in story format
         */
        async downloadStory() {
            await ExportService.downloadStory(this.username);
        },

        // Social sharing methods

        /**
         * Shares the summary on Twitter/X
         */
        shareOnTwitter() {
            SocialShareService.shareOnTwitter(this.data?.stats);
        },

        /**
         * Shares the summary on LinkedIn
         */
        shareOnLinkedIn() {
            SocialShareService.shareOnLinkedIn(this.data?.stats);
        },

        /**
         * Initializes event listeners for keyboard and touch navigation
         */
        init() {
            this.initKeyboardNavigation();
            this.initTouchNavigation();
        },

        /**
         * Sets up keyboard navigation listeners
         */
        initKeyboardNavigation() {
            document.addEventListener('keydown', (e) => {
                if (this.currentSlide > 0 && this.data) {
                    switch (e.key) {
                        case 'ArrowRight':
                        case ' ':
                            e.preventDefault();
                            this.nextSlide();
                            break;
                        case 'ArrowLeft':
                            e.preventDefault();
                            this.prevSlide();
                            break;
                        case 'Escape':
                            this.reset();
                            break;
                    }
                }
            });
        },

        /**
         * Sets up touch swipe navigation for mobile devices
         */
        initTouchNavigation() {
            let touchStartX = 0;
            let touchEndX = 0;

            document.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            document.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > CONFIG.SWIPE_THRESHOLD && this.currentSlide > 0 && this.data) {
                    if (diff > 0) {
                        this.nextSlide();
                    } else {
                        this.prevSlide();
                    }
                }
            }, { passive: true });
        }
    };
}

// Export for global access (required for Alpine.js without build tools)
window.githubWrapped = githubWrapped;

