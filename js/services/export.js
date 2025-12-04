/**
 * Export Service
 * Handles image export functionality using html2canvas
 * @module services/export
 */

/**
 * Service class for exporting and downloading content
 */
export class ExportService {
    /**
     * Downloads the summary card as a PNG image
     * @param {string} username - GitHub username for filename
     * @returns {Promise<void>}
     */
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
                onclone: (clonedDoc) => {
                    this.prepareExportElement(clonedDoc);
                }
            });

            this.downloadCanvas(canvas, `github-wrapped-${username}-2025.png`);
        } catch (error) {
            console.error('Error generating image:', error);
            alert('Error generating image. Please try again.');
        }
    }

    /**
     * Downloads the summary card in vertical story format (1080x1920)
     * @param {string} username - GitHub username for filename
     * @returns {Promise<void>}
     */
    static async downloadStory(username) {
        const card = document.getElementById('export-card');
        if (!card) {
            console.error('Export card element not found');
            return;
        }

        try {
            const storyContainer = this.createStoryContainer();
            const clone = card.cloneNode(true);
            
            clone.style.cssText = `
                max-width: 100%;
                transform: scale(1.2);
                background: #0d1117;
            `;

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
            alert('Error generating story. Please try again.');
        }
    }

    /**
     * Creates a container for story format export
     * @returns {HTMLElement} Story container element
     */
    static createStoryContainer() {
        const container = document.createElement('div');
        container.style.cssText = `
            position: fixed;
            left: -9999px;
            top: 0;
            width: 1080px;
            height: 1920px;
            background: #0d1117;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 60px 40px;
        `;
        return container;
    }

    /**
     * Prepares the export element within a cloned document for html2canvas
     * @param {Document} clonedDoc - Cloned document from html2canvas
     */
    static prepareExportElement(clonedDoc) {
        const exportCard = clonedDoc.getElementById('export-card');
        if (exportCard) {
            exportCard.style.background = '#0d1117';
            exportCard.style.border = 'none';
        }

        // Fix gradient text rendering
        clonedDoc.querySelectorAll('.gradient-text').forEach(el => {
            el.style.color = '#c084fc';
            el.style.background = 'none';
            el.style.webkitTextFillColor = '#c084fc';
        });

        // Fix glass effect elements
        clonedDoc.querySelectorAll('.glass').forEach(el => {
            el.style.background = 'rgba(22, 27, 34, 0.95)';
            el.style.backdropFilter = 'none';
        });

        // Fix flex alignment for badges
        clonedDoc.querySelectorAll('.flex.items-center').forEach(el => {
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.verticalAlign = 'middle';
        });

        // Fix SVG alignment within badges
        clonedDoc.querySelectorAll('.flex.items-center svg').forEach(el => {
            el.style.verticalAlign = 'middle';
            el.style.display = 'inline-block';
            el.style.flexShrink = '0';
        });
    }

    /**
     * Prepares a cloned element for export
     * @param {HTMLElement} clone - Cloned HTML element
     */
    static prepareClonedElement(clone) {
        // Fix glass effect elements
        clone.querySelectorAll('.glass').forEach(el => {
            el.style.background = 'rgba(22, 27, 34, 0.95)';
            el.style.backdropFilter = 'none';
        });

        // Fix gradient text rendering
        clone.querySelectorAll('.gradient-text').forEach(el => {
            el.style.color = '#c084fc';
            el.style.background = 'none';
        });

        // Fix flex alignment for badges
        clone.querySelectorAll('.flex.items-center').forEach(el => {
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.verticalAlign = 'middle';
        });

        // Fix SVG alignment within badges
        clone.querySelectorAll('.flex.items-center svg').forEach(el => {
            el.style.verticalAlign = 'middle';
            el.style.display = 'inline-block';
            el.style.flexShrink = '0';
        });
    }

    /**
     * Downloads a canvas as a PNG file
     * @param {HTMLCanvasElement} canvas - Canvas element to download
     * @param {string} filename - Name for the downloaded file
     */
    static downloadCanvas(canvas, filename) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

