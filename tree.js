/**
 * Tree Traversal Demo Tool
 * Core tree data structure and algorithms implementation
 * Based on Graph Theory principles from Robin J. Wilson's "Introduction to Graph Theory"
 */

class TreeNode {
    constructor(value, x, y) {
        this.value = value;
        this.x = x;
        this.y = y;
        this.left = null;
        this.right = null;
        this.parent = null;
        this.radius = 25;
        this.isHighlighted = false;
        this.isVisited = false;
        this.depth = 0;
    }

    // Check if node is a leaf (no children)
    isLeaf() {
        return this.left === null && this.right === null;
    }

    // Get number of children
    getChildCount() {
        let count = 0;
        if (this.left) count++;
        if (this.right) count++;
        return count;
    }
}

class Tree {
    constructor() {
        this.root = null;
        this.nodes = [];
        this.nodeCounter = 0;
        this.canvas = null;
        this.ctx = null;
        this.draggedNode = null;
        this.isDragging = false;
        this.traversalPath = [];
        this.isTraversing = false;
    }

    // Initialize canvas and event listeners
    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // Set canvas size
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        
        this.setupEventListeners();
        this.draw();
    }

    // Setup mouse and touch event listeners
    setupEventListeners() {
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleTouchStart(e);
        });
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.handleTouchMove(e);
        });
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.handleTouchEnd(e);
        });
    }

    // Handle mouse events
    handleMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const node = this.getNodeAt(x, y);
        if (node) {
            this.draggedNode = node;
            this.isDragging = true;
        }
    }

    handleMouseMove(e) {
        if (this.isDragging && this.draggedNode) {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.draggedNode.x = x;
            this.draggedNode.y = y;
            this.draw();
        }
    }

    handleMouseUp(e) {
        this.isDragging = false;
        this.draggedNode = null;
    }

    handleClick(e) {
        if (this.isDragging) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.addNodeAt(x, y);
    }

    // Handle touch events
    handleTouchStart(e) {
        const touch = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        const node = this.getNodeAt(x, y);
        if (node) {
            this.draggedNode = node;
            this.isDragging = true;
        }
    }

    handleTouchMove(e) {
        if (this.isDragging && this.draggedNode) {
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            this.draggedNode.x = x;
            this.draggedNode.y = y;
            this.draw();
        }
    }

    handleTouchEnd(e) {
        if (!this.isDragging) {
            const touch = e.changedTouches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            this.addNodeAt(x, y);
        }
        
        this.isDragging = false;
        this.draggedNode = null;
    }

    // Get node at specific coordinates
    getNodeAt(x, y) {
        for (let node of this.nodes) {
            const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
            if (distance <= node.radius) {
                return node;
            }
        }
        return null;
    }

    // Add node at specific coordinates
    addNodeAt(x, y) {
        const newNode = new TreeNode(this.nodeCounter++, x, y);
        
        if (this.root === null) {
            this.root = newNode;
            newNode.depth = 0;
        } else {
            // Find the closest node and add as child
            const closestNode = this.findClosestNode(x, y);
            if (closestNode) {
                this.addChild(closestNode, newNode);
            }
        }
        
        this.nodes.push(newNode);
        this.updateDepths();
        this.draw();
        this.updateMetrics();
    }

    // Find closest node to given coordinates
    findClosestNode(x, y) {
        let closestNode = null;
        let minDistance = Infinity;
        
        for (let node of this.nodes) {
            const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
            if (distance < minDistance && distance < 100) { // Within reasonable distance
                minDistance = distance;
                closestNode = node;
            }
        }
        
        return closestNode;
    }

    // Add child to parent node
    addChild(parent, child) {
        if (parent.left === null) {
            parent.left = child;
        } else if (parent.right === null) {
            parent.right = child;
        } else {
            // If both children exist, replace the one that's further from parent
            const leftDistance = Math.sqrt((parent.left.x - child.x) ** 2 + (parent.left.y - child.y) ** 2);
            const rightDistance = Math.sqrt((parent.right.x - child.x) ** 2 + (parent.right.y - child.y) ** 2);
            
            if (leftDistance > rightDistance) {
                parent.left = child;
            } else {
                parent.right = child;
            }
        }
        
        child.parent = parent;
    }

    // Update depth values for all nodes
    updateDepths() {
        if (this.root) {
            this.updateDepthRecursive(this.root, 0);
        }
    }

    updateDepthRecursive(node, depth) {
        if (node === null) return;
        
        node.depth = depth;
        this.updateDepthRecursive(node.left, depth + 1);
        this.updateDepthRecursive(node.right, depth + 1);
    }

    // Clear the tree
    clear() {
        this.root = null;
        this.nodes = [];
        this.nodeCounter = 0;
        this.traversalPath = [];
        this.draw();
        this.updateMetrics();
    }

    // Generate a random tree
    generateRandomTree() {
        this.clear();
        
        const numNodes = Math.floor(Math.random() * 8) + 3; // 3-10 nodes
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        // Add root node
        const rootNode = new TreeNode(0, centerX, centerY);
        this.root = rootNode;
        this.nodes.push(rootNode);
        this.nodeCounter++;
        
        // Add remaining nodes
        for (let i = 1; i < numNodes; i++) {
            const x = Math.random() * (this.canvas.width - 100) + 50;
            const y = Math.random() * (this.canvas.height - 100) + 50;
            this.addNodeAt(x, y);
        }
        
        this.updateDepths();
        this.draw();
        this.updateMetrics();
    }

    // Draw the tree
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw edges first
        this.drawEdges();
        
        // Draw nodes
        this.drawNodes();
    }

    // Draw edges between nodes
    drawEdges() {
        this.ctx.strokeStyle = '#6b7280';
        this.ctx.lineWidth = 2;
        
        for (let node of this.nodes) {
            if (node.left) {
                this.drawEdge(node, node.left);
            }
            if (node.right) {
                this.drawEdge(node, node.right);
            }
        }
    }

    // Draw edge between two nodes
    drawEdge(from, to) {
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance === 0) return;
        
        const unitX = dx / distance;
        const unitY = dy / distance;
        
        const startX = from.x + unitX * from.radius;
        const startY = from.y + unitY * from.radius;
        const endX = to.x - unitX * to.radius;
        const endY = to.y - unitY * to.radius;
        
        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();
    }

    // Draw all nodes
    drawNodes() {
        for (let node of this.nodes) {
            this.drawNode(node);
        }
    }

    // Draw individual node
    drawNode(node) {
        // Node background
        if (node.isHighlighted) {
            this.ctx.fillStyle = '#10b981';
        } else if (node.isVisited) {
            this.ctx.fillStyle = '#6b7280';
        } else {
            this.ctx.fillStyle = '#667eea';
        }
        
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, node.radius, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Node border
        this.ctx.strokeStyle = '#374151';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Node value
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Inter';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(node.value.toString(), node.x, node.y);
    }

    // Reset node states
    resetNodeStates() {
        for (let node of this.nodes) {
            node.isHighlighted = false;
            node.isVisited = false;
        }
        this.draw();
    }

    // Update metrics display
    updateMetrics() {
        const height = this.getHeight();
        const nodeCount = this.nodes.length;
        const leafCount = this.getLeafCount();
        
        document.getElementById('treeHeight').textContent = height;
        document.getElementById('treeDepth').textContent = height; // For trees, depth = height
        document.getElementById('nodeCount').textContent = nodeCount;
        document.getElementById('leafCount').textContent = leafCount;
    }

    // Get tree height
    getHeight() {
        return this.getHeightRecursive(this.root);
    }

    getHeightRecursive(node) {
        if (node === null) return -1;
        
        const leftHeight = this.getHeightRecursive(node.left);
        const rightHeight = this.getHeightRecursive(node.right);
        
        return Math.max(leftHeight, rightHeight) + 1;
    }

    // Get leaf count
    getLeafCount() {
        return this.getLeafCountRecursive(this.root);
    }

    getLeafCountRecursive(node) {
        if (node === null) return 0;
        if (node.isLeaf()) return 1;
        
        return this.getLeafCountRecursive(node.left) + this.getLeafCountRecursive(node.right);
    }

    // Traversal algorithms
    async dfsPreorder() {
        this.resetNodeStates();
        this.traversalPath = [];
        this.isTraversing = true;
        
        await this.dfsPreorderRecursive(this.root);
        this.isTraversing = false;
        this.updateTraversalDisplay();
    }

    async dfsPreorderRecursive(node) {
        if (node === null) return;
        
        // Visit current node
        node.isHighlighted = true;
        this.draw();
        this.traversalPath.push(node.value);
        this.updateTraversalDisplay();
        
        await this.sleep(800);
        
        node.isHighlighted = false;
        node.isVisited = true;
        this.draw();
        
        // Traverse left subtree
        await this.dfsPreorderRecursive(node.left);
        
        // Traverse right subtree
        await this.dfsPreorderRecursive(node.right);
    }

    async dfsInorder() {
        this.resetNodeStates();
        this.traversalPath = [];
        this.isTraversing = true;
        
        await this.dfsInorderRecursive(this.root);
        this.isTraversing = false;
        this.updateTraversalDisplay();
    }

    async dfsInorderRecursive(node) {
        if (node === null) return;
        
        // Traverse left subtree
        await this.dfsInorderRecursive(node.left);
        
        // Visit current node
        node.isHighlighted = true;
        this.draw();
        this.traversalPath.push(node.value);
        this.updateTraversalDisplay();
        
        await this.sleep(800);
        
        node.isHighlighted = false;
        node.isVisited = true;
        this.draw();
        
        // Traverse right subtree
        await this.dfsInorderRecursive(node.right);
    }

    async dfsPostorder() {
        this.resetNodeStates();
        this.traversalPath = [];
        this.isTraversing = true;
        
        await this.dfsPostorderRecursive(this.root);
        this.isTraversing = false;
        this.updateTraversalDisplay();
    }

    async dfsPostorderRecursive(node) {
        if (node === null) return;
        
        // Traverse left subtree
        await this.dfsPostorderRecursive(node.left);
        
        // Traverse right subtree
        await this.dfsPostorderRecursive(node.right);
        
        // Visit current node
        node.isHighlighted = true;
        this.draw();
        this.traversalPath.push(node.value);
        this.updateTraversalDisplay();
        
        await this.sleep(800);
        
        node.isHighlighted = false;
        node.isVisited = true;
        this.draw();
    }

    async bfs() {
        this.resetNodeStates();
        this.traversalPath = [];
        this.isTraversing = true;
        
        if (this.root === null) {
            this.isTraversing = false;
            return;
        }
        
        const queue = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift();
            
            // Visit current node
            node.isHighlighted = true;
            this.draw();
            this.traversalPath.push(node.value);
            this.updateTraversalDisplay();
            
            await this.sleep(800);
            
            node.isHighlighted = false;
            node.isVisited = true;
            this.draw();
            
            // Add children to queue
            if (node.left) {
                queue.push(node.left);
            }
            if (node.right) {
                queue.push(node.right);
            }
        }
        
        this.isTraversing = false;
        this.updateTraversalDisplay();
    }

    // Update traversal path display
    updateTraversalDisplay() {
        const pathDisplay = document.getElementById('traversalPath');
        if (this.traversalPath.length === 0) {
            pathDisplay.textContent = 'No traversal performed yet';
        } else {
            pathDisplay.textContent = this.traversalPath.join(' → ');
        }
    }

    // Utility function for delays
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
} 