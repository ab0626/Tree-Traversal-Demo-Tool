/**
 * Tree Traversal Demo Tool - Main Application Logic
 * Handles UI interactions and coordinates the tree visualization
 */

class TreeTraversalApp {
    constructor() {
        this.tree = new Tree();
        this.isInitialized = false;
    }

    // Initialize the application
    init() {
        if (this.isInitialized) return;
        
        // Initialize tree with canvas
        this.tree.init('treeCanvas');
        
        // Setup event listeners
        this.setupButtonListeners();
        this.setupTabListeners();
        
        // Generate initial random tree
        this.tree.generateRandomTree();
        
        this.isInitialized = true;
        console.log('Tree Traversal Demo Tool initialized successfully');
    }

    // Setup button event listeners
    setupButtonListeners() {
        // Tree control buttons
        document.getElementById('addNode').addEventListener('click', () => {
            this.showAddNodeInstructions();
        });

        document.getElementById('clearTree').addEventListener('click', () => {
            this.clearTree();
        });

        document.getElementById('randomTree').addEventListener('click', () => {
            this.generateRandomTree();
        });

        // Traversal algorithm buttons
        document.getElementById('dfsPreorder').addEventListener('click', () => {
            this.runTraversal('dfsPreorder');
        });

        document.getElementById('dfsInorder').addEventListener('click', () => {
            this.runTraversal('dfsInorder');
        });

        document.getElementById('dfsPostorder').addEventListener('click', () => {
            this.runTraversal('dfsPostorder');
        });

        document.getElementById('bfs').addEventListener('click', () => {
            this.runTraversal('bfs');
        });
    }

    // Setup tab event listeners
    setupTabListeners() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanes = document.querySelectorAll('.tab-pane');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Add active class to clicked button and corresponding pane
                button.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });
    }

    // Show instructions for adding nodes
    showAddNodeInstructions() {
        const instructions = [
            'Click anywhere on the canvas to add a new node.',
            'The new node will be connected to the closest existing node.',
            'Drag nodes to reposition them.',
            'Try creating different tree structures!'
        ];

        this.showNotification(instructions.join(' '), 'info');
    }

    // Clear the tree
    clearTree() {
        if (this.tree.nodes.length === 0) {
            this.showNotification('Tree is already empty!', 'warning');
            return;
        }

        if (confirm('Are you sure you want to clear the entire tree?')) {
            this.tree.clear();
            this.showNotification('Tree cleared successfully!', 'success');
        }
    }

    // Generate a random tree
    generateRandomTree() {
        this.tree.generateRandomTree();
        this.showNotification('Random tree generated! Click on traversal algorithms to see them in action.', 'success');
    }

    // Run traversal algorithm
    async runTraversal(algorithmType) {
        if (this.tree.nodes.length === 0) {
            this.showNotification('Please add some nodes to the tree first!', 'warning');
            return;
        }

        if (this.tree.isTraversing) {
            this.showNotification('A traversal is already in progress. Please wait.', 'warning');
            return;
        }

        // Disable all algorithm buttons during traversal
        this.setAlgorithmButtonsState(false);

        try {
            const algorithmNames = {
                'dfsPreorder': 'DFS Pre-order',
                'dfsInorder': 'DFS In-order',
                'dfsPostorder': 'DFS Post-order',
                'bfs': 'BFS'
            };

            const algorithmName = algorithmNames[algorithmType];
            this.showNotification(`Running ${algorithmName} traversal...`, 'info');

            // Run the selected algorithm
            switch (algorithmType) {
                case 'dfsPreorder':
                    await this.tree.dfsPreorder();
                    break;
                case 'dfsInorder':
                    await this.tree.dfsInorder();
                    break;
                case 'dfsPostorder':
                    await this.tree.dfsPostorder();
                    break;
                case 'bfs':
                    await this.tree.bfs();
                    break;
                default:
                    throw new Error('Unknown algorithm type');
            }

            this.showNotification(`${algorithmName} traversal completed!`, 'success');
        } catch (error) {
            console.error('Error during traversal:', error);
            this.showNotification('An error occurred during traversal.', 'error');
        } finally {
            // Re-enable all algorithm buttons
            this.setAlgorithmButtonsState(true);
        }
    }

    // Set algorithm buttons state (enabled/disabled)
    setAlgorithmButtonsState(enabled) {
        const algorithmButtons = [
            'dfsPreorder',
            'dfsInorder',
            'dfsPostorder',
            'bfs'
        ];

        algorithmButtons.forEach(buttonId => {
            const button = document.getElementById(buttonId);
            if (button) {
                button.disabled = !enabled;
            }
        });
    }

    // Show notification message
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            max-width: 400px;
            animation: slideIn 0.3s ease;
            font-family: 'Inter', sans-serif;
            font-size: 0.9rem;
        `;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
        `;
        document.head.appendChild(style);

        // Add to page
        document.body.appendChild(notification);

        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    // Get notification icon based on type
    getNotificationIcon(type) {
        const icons = {
            'success': 'fa-check-circle',
            'error': 'fa-exclamation-circle',
            'warning': 'fa-exclamation-triangle',
            'info': 'fa-info-circle'
        };
        return icons[type] || icons.info;
    }

    // Get notification color based on type
    getNotificationColor(type) {
        const colors = {
            'success': '#10b981',
            'error': '#ef4444',
            'warning': '#f59e0b',
            'info': '#3b82f6'
        };
        return colors[type] || colors.info;
    }

    // Handle window resize
    handleResize() {
        if (this.tree.canvas) {
            const rect = this.tree.canvas.getBoundingClientRect();
            this.tree.canvas.width = rect.width;
            this.tree.canvas.height = rect.height;
            this.tree.draw();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new TreeTraversalApp();
    app.init();

    // Handle window resize
    window.addEventListener('resize', () => {
        app.handleResize();
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + N to add node
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            app.showAddNodeInstructions();
        }
        
        // Ctrl/Cmd + R to generate random tree
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            app.generateRandomTree();
        }
        
        // Ctrl/Cmd + C to clear tree
        if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
            e.preventDefault();
            app.clearTree();
        }
    });

    // Add helpful tooltips
    const addTooltips = () => {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            const text = button.textContent.trim();
            if (text.includes('DFS Pre-order')) {
                button.title = 'Visit root, then left subtree, then right subtree';
            } else if (text.includes('DFS In-order')) {
                button.title = 'Visit left subtree, then root, then right subtree';
            } else if (text.includes('DFS Post-order')) {
                button.title = 'Visit left subtree, then right subtree, then root';
            } else if (text.includes('BFS')) {
                button.title = 'Visit all nodes at current level before moving to next level';
            } else if (text.includes('Add Node')) {
                button.title = 'Click on canvas to add nodes (or use Ctrl+N)';
            } else if (text.includes('Random Tree')) {
                button.title = 'Generate a random tree structure (or use Ctrl+R)';
            } else if (text.includes('Clear Tree')) {
                button.title = 'Remove all nodes from the tree (or use Ctrl+C)';
            }
        });
    };

    // Add tooltips after a short delay to ensure DOM is ready
    setTimeout(addTooltips, 100);

    console.log('Tree Traversal Demo Tool loaded successfully!');
    console.log('Keyboard shortcuts: Ctrl+N (add node), Ctrl+R (random tree), Ctrl+C (clear tree)');
}); 