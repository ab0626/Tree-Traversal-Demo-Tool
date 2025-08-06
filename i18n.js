// Internationalization (i18n) System for Tree Traversal Demo Tool
// Supports European and Asian languages for global educational use

const translations = {
    en: {
        // Main Interface
        title: "Tree Traversal Demo Tool",
        subtitle: "Interactive visualization of DFS, BFS, and tree metrics based on Graph Theory principles",
        
        // Tree Controls
        treeControls: "Tree Controls",
        addNode: "Add Node",
        clearTree: "Clear Tree",
        randomTree: "Random Tree",
        
        // Traversal Algorithms
        traversalAlgorithms: "Traversal Algorithms",
        dfsPreorder: "DFS Pre-order",
        dfsInorder: "DFS In-order",
        dfsPostorder: "DFS Post-order",
        bfs: "BFS",
        
        // Tree Metrics
        treeMetrics: "Tree Metrics",
        height: "Height:",
        depth: "Depth:",
        nodes: "Nodes:",
        leaves: "Leaves:",
        
        // Instructions
        instructions: "Instructions",
        click: "Click",
        clickDesc: "on the canvas to add nodes",
        drag: "Drag",
        dragDesc: "nodes to reposition them",
        select: "Select",
        selectDesc: "traversal algorithm to visualize",
        watch: "Watch",
        watchDesc: "step-by-step traversal animation",
        
        // Traversal Info
        traversalPath: "Traversal Path",
        noTraversal: "No traversal performed yet",
        
        // Algorithm Theory
        algorithmTheory: "Algorithm Theory",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "Metrics",
        
        // DFS Section
        depthFirstSearch: "Depth-First Search (DFS)",
        preorder: "Pre-order:",
        preorderDesc: "Root → Left subtree → Right subtree",
        inorder: "In-order:",
        inorderDesc: "Left subtree → Root → Right subtree",
        postorder: "Post-order:",
        postorderDesc: "Left subtree → Right subtree → Root",
        timeComplexity: "Time Complexity:",
        timeComplexityDesc: "O(V + E) where V = vertices, E = edges",
        spaceComplexity: "Space Complexity:",
        spaceComplexityDesc: "O(h) where h = height of tree",
        
        // BFS Section
        breadthFirstSearch: "Breadth-First Search (BFS)",
        bfsDesc: "Explores all nodes at the current depth before moving to the next level.",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) where w = maximum width",
        applications: "Applications:",
        bfsApplications: "Level-order traversal, shortest path in unweighted graphs",
        
        // Metrics Section
        heightDesc: "Length of path from root to deepest leaf",
        depthDesc: "Length of path from root to a specific node",
        nodesDesc: "Total number of vertices in the tree",
        leavesDesc: "Nodes with no children"
    },
    
    // European Languages
    es: {
        title: "Herramienta de Demostración de Recorrido de Árboles",
        subtitle: "Visualización interactiva de DFS, BFS y métricas de árboles basada en principios de Teoría de Grafos",
        treeControls: "Controles del Árbol",
        addNode: "Agregar Nodo",
        clearTree: "Limpiar Árbol",
        randomTree: "Árbol Aleatorio",
        traversalAlgorithms: "Algoritmos de Recorrido",
        dfsPreorder: "DFS Pre-orden",
        dfsInorder: "DFS In-orden",
        dfsPostorder: "DFS Post-orden",
        bfs: "BFS",
        treeMetrics: "Métricas del Árbol",
        height: "Altura:",
        depth: "Profundidad:",
        nodes: "Nodos:",
        leaves: "Hojas:",
        instructions: "Instrucciones",
        click: "Haz clic",
        clickDesc: "en el canvas para agregar nodos",
        drag: "Arrastra",
        dragDesc: "nodos para reposicionarlos",
        select: "Selecciona",
        selectDesc: "algoritmo de recorrido para visualizar",
        watch: "Observa",
        watchDesc: "la animación paso a paso del recorrido",
        traversalPath: "Ruta de Recorrido",
        noTraversal: "Aún no se ha realizado ningún recorrido",
        algorithmTheory: "Teoría de Algoritmos",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "Métricas",
        depthFirstSearch: "Búsqueda en Profundidad (DFS)",
        preorder: "Pre-orden:",
        preorderDesc: "Raíz → Subárbol izquierdo → Subárbol derecho",
        inorder: "In-orden:",
        inorderDesc: "Subárbol izquierdo → Raíz → Subárbol derecho",
        postorder: "Post-orden:",
        postorderDesc: "Subárbol izquierdo → Subárbol derecho → Raíz",
        timeComplexity: "Complejidad Temporal:",
        timeComplexityDesc: "O(V + E) donde V = vértices, E = aristas",
        spaceComplexity: "Complejidad Espacial:",
        spaceComplexityDesc: "O(h) donde h = altura del árbol",
        breadthFirstSearch: "Búsqueda en Anchura (BFS)",
        bfsDesc: "Explora todos los nodos en el nivel actual antes de pasar al siguiente nivel.",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) donde w = ancho máximo",
        applications: "Aplicaciones:",
        bfsApplications: "Recorrido por niveles, camino más corto en grafos no ponderados",
        heightDesc: "Longitud del camino desde la raíz hasta la hoja más profunda",
        depthDesc: "Longitud del camino desde la raíz hasta un nodo específico",
        nodesDesc: "Número total de vértices en el árbol",
        leavesDesc: "Nodos sin hijos"
    },
    
    fr: {
        title: "Outil de Démonstration de Parcours d'Arbres",
        subtitle: "Visualisation interactive de DFS, BFS et métriques d'arbres basée sur les principes de la Théorie des Graphes",
        treeControls: "Contrôles de l'Arbre",
        addNode: "Ajouter un Nœud",
        clearTree: "Effacer l'Arbre",
        randomTree: "Arbre Aléatoire",
        traversalAlgorithms: "Algorithmes de Parcours",
        dfsPreorder: "DFS Pré-ordre",
        dfsInorder: "DFS In-ordre",
        dfsPostorder: "DFS Post-ordre",
        bfs: "BFS",
        treeMetrics: "Métriques de l'Arbre",
        height: "Hauteur:",
        depth: "Profondeur:",
        nodes: "Nœuds:",
        leaves: "Feuilles:",
        instructions: "Instructions",
        click: "Cliquez",
        clickDesc: "sur le canvas pour ajouter des nœuds",
        drag: "Glissez",
        dragDesc: "les nœuds pour les repositionner",
        select: "Sélectionnez",
        selectDesc: "l'algorithme de parcours à visualiser",
        watch: "Observez",
        watchDesc: "l'animation étape par étape du parcours",
        traversalPath: "Chemin de Parcours",
        noTraversal: "Aucun parcours effectué pour le moment",
        algorithmTheory: "Théorie des Algorithmes",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "Métriques",
        depthFirstSearch: "Parcours en Profondeur (DFS)",
        preorder: "Pré-ordre:",
        preorderDesc: "Racine → Sous-arbre gauche → Sous-arbre droit",
        inorder: "In-ordre:",
        inorderDesc: "Sous-arbre gauche → Racine → Sous-arbre droit",
        postorder: "Post-ordre:",
        postorderDesc: "Sous-arbre gauche → Sous-arbre droit → Racine",
        timeComplexity: "Complexité Temporelle:",
        timeComplexityDesc: "O(V + E) où V = sommets, E = arêtes",
        spaceComplexity: "Complexité Spatiale:",
        spaceComplexityDesc: "O(h) où h = hauteur de l'arbre",
        breadthFirstSearch: "Parcours en Largeur (BFS)",
        bfsDesc: "Explore tous les nœuds au niveau actuel avant de passer au niveau suivant.",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) où w = largeur maximale",
        applications: "Applications:",
        bfsApplications: "Parcours par niveaux, chemin le plus court dans les graphes non pondérés",
        heightDesc: "Longueur du chemin de la racine à la feuille la plus profonde",
        depthDesc: "Longueur du chemin de la racine à un nœud spécifique",
        nodesDesc: "Nombre total de sommets dans l'arbre",
        leavesDesc: "Nœuds sans enfants"
    },
    
    de: {
        title: "Baum-Durchlauf-Demonstrationstool",
        subtitle: "Interaktive Visualisierung von DFS, BFS und Baum-Metriken basierend auf Graphentheorie-Prinzipien",
        treeControls: "Baum-Steuerung",
        addNode: "Knoten Hinzufügen",
        clearTree: "Baum Löschen",
        randomTree: "Zufälliger Baum",
        traversalAlgorithms: "Durchlauf-Algorithmen",
        dfsPreorder: "DFS Pre-Order",
        dfsInorder: "DFS In-Order",
        dfsPostorder: "DFS Post-Order",
        bfs: "BFS",
        treeMetrics: "Baum-Metriken",
        height: "Höhe:",
        depth: "Tiefe:",
        nodes: "Knoten:",
        leaves: "Blätter:",
        instructions: "Anweisungen",
        click: "Klicken",
        clickDesc: "auf das Canvas, um Knoten hinzuzufügen",
        drag: "Ziehen",
        dragDesc: "Sie Knoten, um sie neu zu positionieren",
        select: "Wählen",
        selectDesc: "Sie den Durchlauf-Algorithmus zur Visualisierung",
        watch: "Beobachten",
        watchDesc: "Sie die schrittweise Durchlauf-Animation",
        traversalPath: "Durchlauf-Pfad",
        noTraversal: "Noch kein Durchlauf durchgeführt",
        algorithmTheory: "Algorithmus-Theorie",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "Metriken",
        depthFirstSearch: "Tiefensuche (DFS)",
        preorder: "Pre-Order:",
        preorderDesc: "Wurzel → Linker Teilbaum → Rechter Teilbaum",
        inorder: "In-Order:",
        inorderDesc: "Linker Teilbaum → Wurzel → Rechter Teilbaum",
        postorder: "Post-Order:",
        postorderDesc: "Linker Teilbaum → Rechter Teilbaum → Wurzel",
        timeComplexity: "Zeitkomplexität:",
        timeComplexityDesc: "O(V + E) wobei V = Knoten, E = Kanten",
        spaceComplexity: "Raumkomplexität:",
        spaceComplexityDesc: "O(h) wobei h = Höhe des Baums",
        breadthFirstSearch: "Breitensuche (BFS)",
        bfsDesc: "Erkundet alle Knoten auf der aktuellen Ebene, bevor zur nächsten Ebene gewechselt wird.",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) wobei w = maximale Breite",
        applications: "Anwendungen:",
        bfsApplications: "Level-Order-Durchlauf, kürzester Pfad in ungewichteten Graphen",
        heightDesc: "Länge des Pfads von der Wurzel zum tiefsten Blatt",
        depthDesc: "Länge des Pfads von der Wurzel zu einem bestimmten Knoten",
        nodesDesc: "Gesamtanzahl der Knoten im Baum",
        leavesDesc: "Knoten ohne Kinder"
    },
    
    // Asian Languages
    zh: {
        title: "树遍历演示工具",
        subtitle: "基于图论原理的DFS、BFS和树度量的交互式可视化",
        treeControls: "树控制",
        addNode: "添加节点",
        clearTree: "清空树",
        randomTree: "随机树",
        traversalAlgorithms: "遍历算法",
        dfsPreorder: "DFS 前序遍历",
        dfsInorder: "DFS 中序遍历",
        dfsPostorder: "DFS 后序遍历",
        bfs: "BFS",
        treeMetrics: "树度量",
        height: "高度:",
        depth: "深度:",
        nodes: "节点:",
        leaves: "叶子:",
        instructions: "使用说明",
        click: "点击",
        clickDesc: "画布添加节点",
        drag: "拖拽",
        dragDesc: "节点重新定位",
        select: "选择",
        selectDesc: "遍历算法进行可视化",
        watch: "观察",
        watchDesc: "逐步遍历动画",
        traversalPath: "遍历路径",
        noTraversal: "尚未执行遍历",
        algorithmTheory: "算法理论",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "度量",
        depthFirstSearch: "深度优先搜索 (DFS)",
        preorder: "前序遍历:",
        preorderDesc: "根 → 左子树 → 右子树",
        inorder: "中序遍历:",
        inorderDesc: "左子树 → 根 → 右子树",
        postorder: "后序遍历:",
        postorderDesc: "左子树 → 右子树 → 根",
        timeComplexity: "时间复杂度:",
        timeComplexityDesc: "O(V + E) 其中 V = 顶点, E = 边",
        spaceComplexity: "空间复杂度:",
        spaceComplexityDesc: "O(h) 其中 h = 树的高度",
        breadthFirstSearch: "广度优先搜索 (BFS)",
        bfsDesc: "在移动到下一层之前探索当前深度的所有节点。",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) 其中 w = 最大宽度",
        applications: "应用:",
        bfsApplications: "层序遍历，无权图中的最短路径",
        heightDesc: "从根到最深叶子的路径长度",
        depthDesc: "从根到特定节点的路径长度",
        nodesDesc: "树中顶点的总数",
        leavesDesc: "没有子节点的节点"
    },
    
    ja: {
        title: "木構造走査デモツール",
        subtitle: "グラフ理論の原理に基づくDFS、BFS、木構造メトリクスのインタラクティブな可視化",
        treeControls: "木構造制御",
        addNode: "ノード追加",
        clearTree: "木構造クリア",
        randomTree: "ランダム木構造",
        traversalAlgorithms: "走査アルゴリズム",
        dfsPreorder: "DFS 先行順",
        dfsInorder: "DFS 中間順",
        dfsPostorder: "DFS 後行順",
        bfs: "BFS",
        treeMetrics: "木構造メトリクス",
        height: "高さ:",
        depth: "深さ:",
        nodes: "ノード:",
        leaves: "葉:",
        instructions: "使用方法",
        click: "クリック",
        clickDesc: "キャンバスにノードを追加",
        drag: "ドラッグ",
        dragDesc: "ノードを再配置",
        select: "選択",
        selectDesc: "走査アルゴリズムを可視化",
        watch: "観察",
        watchDesc: "ステップバイステップの走査アニメーション",
        traversalPath: "走査パス",
        noTraversal: "まだ走査が実行されていません",
        algorithmTheory: "アルゴリズム理論",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "メトリクス",
        depthFirstSearch: "深さ優先探索 (DFS)",
        preorder: "先行順:",
        preorderDesc: "根 → 左部分木 → 右部分木",
        inorder: "中間順:",
        inorderDesc: "左部分木 → 根 → 右部分木",
        postorder: "後行順:",
        postorderDesc: "左部分木 → 右部分木 → 根",
        timeComplexity: "時間計算量:",
        timeComplexityDesc: "O(V + E) ここで V = 頂点, E = 辺",
        spaceComplexity: "空間計算量:",
        spaceComplexityDesc: "O(h) ここで h = 木の高さ",
        breadthFirstSearch: "幅優先探索 (BFS)",
        bfsDesc: "次のレベルに移動する前に、現在の深さのすべてのノードを探索します。",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) ここで w = 最大幅",
        applications: "応用:",
        bfsApplications: "レベル順走査、重みなしグラフでの最短経路",
        heightDesc: "根から最も深い葉までの経路の長さ",
        depthDesc: "根から特定のノードまでの経路の長さ",
        nodesDesc: "木の頂点の総数",
        leavesDesc: "子を持たないノード"
    },
    
    ko: {
        title: "트리 순회 데모 도구",
        subtitle: "그래프 이론 원리에 기반한 DFS, BFS 및 트리 메트릭의 인터랙티브 시각화",
        treeControls: "트리 제어",
        addNode: "노드 추가",
        clearTree: "트리 지우기",
        randomTree: "랜덤 트리",
        traversalAlgorithms: "순회 알고리즘",
        dfsPreorder: "DFS 전위 순회",
        dfsInorder: "DFS 중위 순회",
        dfsPostorder: "DFS 후위 순회",
        bfs: "BFS",
        treeMetrics: "트리 메트릭",
        height: "높이:",
        depth: "깊이:",
        nodes: "노드:",
        leaves: "잎:",
        instructions: "사용법",
        click: "클릭",
        clickDesc: "캔버스에 노드 추가",
        drag: "드래그",
        dragDesc: "노드 재배치",
        select: "선택",
        selectDesc: "순회 알고리즘 시각화",
        watch: "관찰",
        watchDesc: "단계별 순회 애니메이션",
        traversalPath: "순회 경로",
        noTraversal: "아직 순회가 실행되지 않았습니다",
        algorithmTheory: "알고리즘 이론",
        dfs: "DFS",
        bfs: "BFS",
        metrics: "메트릭",
        depthFirstSearch: "깊이 우선 탐색 (DFS)",
        preorder: "전위 순회:",
        preorderDesc: "루트 → 왼쪽 서브트리 → 오른쪽 서브트리",
        inorder: "중위 순회:",
        inorderDesc: "왼쪽 서브트리 → 루트 → 오른쪽 서브트리",
        postorder: "후위 순회:",
        postorderDesc: "왼쪽 서브트리 → 오른쪽 서브트리 → 루트",
        timeComplexity: "시간 복잡도:",
        timeComplexityDesc: "O(V + E) 여기서 V = 정점, E = 간선",
        spaceComplexity: "공간 복잡도:",
        spaceComplexityDesc: "O(h) 여기서 h = 트리의 높이",
        breadthFirstSearch: "너비 우선 탐색 (BFS)",
        bfsDesc: "다음 레벨로 이동하기 전에 현재 깊이의 모든 노드를 탐색합니다.",
        bfsTimeComplexity: "O(V + E)",
        bfsSpaceComplexity: "O(w) 여기서 w = 최대 너비",
        applications: "응용:",
        bfsApplications: "레벨 순서 순회, 가중치 없는 그래프에서의 최단 경로",
        heightDesc: "루트에서 가장 깊은 잎까지의 경로 길이",
        depthDesc: "루트에서 특정 노드까지의 경로 길이",
        nodesDesc: "트리의 정점 총 수",
        leavesDesc: "자식이 없는 노드"
    }
};

// Internationalization class
class I18n {
    constructor() {
        this.currentLanguage = 'en';
        this.init();
    }
    
    init() {
        // Set up language selector
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.setLanguage(e.target.value);
            });
        }
        
        // Detect browser language
        this.detectBrowserLanguage();
        
        // Apply initial language
        this.applyLanguage();
    }
    
    detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0];
        
        if (translations[langCode]) {
            this.currentLanguage = langCode;
        }
    }
    
    setLanguage(langCode) {
        if (translations[langCode]) {
            this.currentLanguage = langCode;
            this.applyLanguage();
            
            // Update document language attribute
            document.documentElement.lang = langCode;
            
            // Save preference
            localStorage.setItem('preferredLanguage', langCode);
        }
    }
    
    applyLanguage() {
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                element.textContent = translation;
            }
        });
    }
    
    getTranslation(key) {
        const lang = translations[this.currentLanguage];
        return lang ? lang[key] : translations.en[key];
    }
    
    getCurrentLanguage() {
        return this.currentLanguage;
    }
}

// Initialize internationalization when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
    
    // Set saved language preference
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && translations[savedLang]) {
        window.i18n.setLanguage(savedLang);
    }
}); 