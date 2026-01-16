// ============================================================================
// AVL TREE IMPLEMENTATION - USING C++ CONCEPTS IN JAVASCRIPT
// ============================================================================

// Student Class - Represents data encapsulation (C++ class concept)
class Student {
    constructor(id, name, grade, department) {
        this.id = id;              // Primary key
        this.name = name;
        this.grade = grade;
        this.department = department;
    }

    // Method to display student info - Simulating member functions
    toString() {
        return `ID: ${this.id}, Name: ${this.name}, Grade: ${this.grade}, Dept: ${this.department}`;
    }
}

// AVL Tree Node Class - Template-like structure (C++ struct/class)
class AVLNode {
    constructor(student) {
        this.student = student;    // Data (like C++ template parameter)
        this.left = null;          // Pointer to left child
        this.right = null;         // Pointer to right child
        this.height = 1;           // Height for balance calculation
    }
}

// AVL Tree Class - Main data structure (C++ class with private/public members)
class AVLTree {
    constructor() {
        this.root = null;          // Root pointer
        this.rotationCount = 0;    // Track rotations for statistics
    }

    // ========================================================================
    // UTILITY FUNCTIONS - Similar to C++ helper methods
    // ========================================================================

    // Get height of node - Handles null case (defensive programming)
    getHeight(node) {
        return node === null ? 0 : node.height;
    }

    // Get balance factor - Core AVL concept
    getBalanceFactor(node) {
        return node === null ? 0 : this.getHeight(node.left) - this.getHeight(node.right);
    }

    // Update height - Recalculates after rotations
    updateHeight(node) {
        if (node !== null) {
            node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
        }
    }

    // ========================================================================
    // ROTATION FUNCTIONS - AVL Tree Balancing (C++ pointer manipulation)
    // ========================================================================

    // Right Rotation (Single Rotation) - LL Case
    rotateRight(y) {
        this.rotationCount++;
        
        // Perform rotation (pointer manipulation like C++)
        let x = y.left;
        let T2 = x.right;

        // Rotate
        x.right = y;
        y.left = T2;

        // Update heights (bottom-up)
        this.updateHeight(y);
        this.updateHeight(x);

        // Return new root
        return x;
    }

    // Left Rotation (Single Rotation) - RR Case
    rotateLeft(x) {
        this.rotationCount++;
        
        // Perform rotation
        let y = x.right;
        let T2 = y.left;

        // Rotate
        y.left = x;
        x.right = T2;

        // Update heights
        this.updateHeight(x);
        this.updateHeight(y);

        // Return new root
        return y;
    }

    // ========================================================================
    // INSERT OPERATION - Recursive with balancing (C++ recursion + references)
    // ========================================================================

    insert(student) {
        this.root = this._insertNode(this.root, student);
        this.updateStatistics();
    }

    _insertNode(node, student) {
        // 1. Standard BST insertion
        if (node === null) {
            return new AVLNode(student);
        }

        // Binary search tree property
        if (student.id < node.student.id) {
            node.left = this._insertNode(node.left, student);
        } else if (student.id > node.student.id) {
            node.right = this._insertNode(node.right, student);
        } else {
            // Duplicate IDs not allowed
            throw new Error("Student ID already exists!");
        }

        // 2. Update height of ancestor node
        this.updateHeight(node);

        // 3. Get balance factor
        let balance = this.getBalanceFactor(node);

        // 4. Balance the tree (4 cases)
        
        // Left-Left Case (LL)
        if (balance > 1 && student.id < node.left.student.id) {
            return this.rotateRight(node);
        }

        // Right-Right Case (RR)
        if (balance < -1 && student.id > node.right.student.id) {
            return this.rotateLeft(node);
        }

        // Left-Right Case (LR)
        if (balance > 1 && student.id > node.left.student.id) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }

        // Right-Left Case (RL)
        if (balance < -1 && student.id < node.right.student.id) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
        }

        // Return unchanged node pointer
        return node;
    }

    // ========================================================================
    // DELETE OPERATION - Recursive with balancing (C++ deletion logic)
    // ========================================================================

    delete(id) {
        this.root = this._deleteNode(this.root, id);
        this.updateStatistics();
    }

    _deleteNode(node, id) {
        // 1. Standard BST deletion
        if (node === null) {
            throw new Error("Student not found!");
        }

        // Search for node
        if (id < node.student.id) {
            node.left = this._deleteNode(node.left, id);
        } else if (id > node.student.id) {
            node.right = this._deleteNode(node.right, id);
        } else {
            // Node found - perform deletion
            
            // Case 1: Node with only one child or no child
            if (node.left === null) {
                return node.right;
            } else if (node.right === null) {
                return node.left;
            }

            // Case 2: Node with two children
            // Get inorder successor (smallest in right subtree)
            let minNode = this._findMin(node.right);
            
            // Copy successor's data
            node.student = minNode.student;
            
            // Delete the successor
            node.right = this._deleteNode(node.right, minNode.student.id);
        }

        // If tree had only one node
        if (node === null) {
            return node;
        }

        // 2. Update height
        this.updateHeight(node);

        // 3. Get balance factor
        let balance = this.getBalanceFactor(node);

        // 4. Balance the tree (4 cases)
        
        // Left-Left Case
        if (balance > 1 && this.getBalanceFactor(node.left) >= 0) {
            return this.rotateRight(node);
        }

        // Left-Right Case
        if (balance > 1 && this.getBalanceFactor(node.left) < 0) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }

        // Right-Right Case
        if (balance < -1 && this.getBalanceFactor(node.right) <= 0) {
            return this.rotateLeft(node);
        }

        // Right-Left Case
        if (balance < -1 && this.getBalanceFactor(node.right) > 0) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
        }

        return node;
    }

    // Find minimum node (helper for deletion)
    _findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    // ========================================================================
    // SEARCH OPERATION - O(log n) complexity (C++ binary search)
    // ========================================================================

    search(id) {
        return this._searchNode(this.root, id);
    }

    _searchNode(node, id) {
        // Base case: not found
        if (node === null) {
            return null;
        }

        // Found
        if (id === node.student.id) {
            return node.student;
        }

        // Search in left or right subtree
        if (id < node.student.id) {
            return this._searchNode(node.left, id);
        } else {
            return this._searchNode(node.right, id);
        }
    }

    // ========================================================================
    // TREE TRAVERSALS - All standard C++ traversal algorithms
    // ========================================================================

    // In-order Traversal (Left-Root-Right) - Gives sorted order
    inOrderTraversal() {
        let result = [];
        this._inOrder(this.root, result);
        return result;
    }

    _inOrder(node, result) {
        if (node !== null) {
            this._inOrder(node.left, result);
            result.push(node.student);
            this._inOrder(node.right, result);
        }
    }

    // Pre-order Traversal (Root-Left-Right)
    preOrderTraversal() {
        let result = [];
        this._preOrder(this.root, result);
        return result;
    }

    _preOrder(node, result) {
        if (node !== null) {
            result.push(node.student);
            this._preOrder(node.left, result);
            this._preOrder(node.right, result);
        }
    }

    // Post-order Traversal (Left-Right-Root)
    postOrderTraversal() {
        let result = [];
        this._postOrder(this.root, result);
        return result;
    }

    _postOrder(node, result) {
        if (node !== null) {
            this._postOrder(node.left, result);
            this._postOrder(node.right, result);
            result.push(node.student);
        }
    }

    // Level-order Traversal (Breadth-First) - Uses Queue (C++ STL queue)
    levelOrderTraversal() {
        let result = [];
        if (this.root === null) return result;

        // Simulate C++ queue using JavaScript array
        let queue = [];
        queue.push(this.root);

        while (queue.length > 0) {
            let node = queue.shift(); // Dequeue
            result.push(node.student);

            if (node.left !== null) {
                queue.push(node.left);   // Enqueue
            }
            if (node.right !== null) {
                queue.push(node.right);  // Enqueue
            }
        }

        return result;
    }

    // ========================================================================
    // STATISTICS AND UTILITY FUNCTIONS
    // ========================================================================

    // Count total nodes
    countNodes() {
        return this._countNodes(this.root);
    }

    _countNodes(node) {
        if (node === null) return 0;
        return 1 + this._countNodes(node.left) + this._countNodes(node.right);
    }

    // Get tree height
    getTreeHeight() {
        return this.getHeight(this.root);
    }

    // Get root balance factor
    getRootBalanceFactor() {
        return this.getBalanceFactor(this.root);
    }

    // Update UI statistics
    updateStatistics() {
        document.getElementById('totalNodes').textContent = this.countNodes();
        document.getElementById('treeHeight').textContent = this.getTreeHeight();
        document.getElementById('balanceFactor').textContent = this.getRootBalanceFactor();
        document.getElementById('rotationCount').textContent = this.rotationCount;
    }

    // Visualize tree structure
    visualizeTree() {
        const visualization = document.getElementById('treeVisualization');
        visualization.innerHTML = '';

        if (this.root === null) {
            visualization.innerHTML = '<p class="placeholder">Tree is empty</p>';
            return;
        }

        this._visualizeLevel(this.root, visualization, 0);
    }

    _visualizeLevel(node, container, level) {
        if (node === null) return;

        // Get or create level container
        let levelDiv = container.querySelector(`[data-level="${level}"]`);
        if (!levelDiv) {
            levelDiv = document.createElement('div');
            levelDiv.className = 'tree-level';
            levelDiv.setAttribute('data-level', level);
            levelDiv.innerHTML = `<strong>Level ${level}:</strong> `;
            container.appendChild(levelDiv);
        }

        // Add node to level
        const nodeSpan = document.createElement('span');
        nodeSpan.className = 'tree-node';
        nodeSpan.textContent = `ID:${node.student.id} (h:${node.height})`;
        levelDiv.appendChild(nodeSpan);

        // Recursively add children
        this._visualizeLevel(node.left, container, level + 1);
        this._visualizeLevel(node.right, container, level + 1);
    }
}

// ============================================================================
// GLOBAL TREE INSTANCE - Simulating C++ global object
// ============================================================================

const studentTree = new AVLTree();

// ============================================================================
// UI INTERACTION FUNCTIONS
// ============================================================================

// Show toast message (notification system)
function showToast(message, type = 'info') {
    const toast = document.getElementById('messageToast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Form submission handler
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    try {
        const id = parseInt(document.getElementById('studentId').value);
        const name = document.getElementById('studentName').value.trim();
        const grade = parseFloat(document.getElementById('studentGrade').value);
        const dept = document.getElementById('studentDept').value.trim();

        // Validation
        if (grade < 0 || grade > 10) {
            throw new Error("Grade must be between 0 and 10");
        }

        // Create and insert student
        const student = new Student(id, name, grade, dept);
        studentTree.insert(student);

        // Update UI
        showToast(`Student ${name} added successfully!`, 'success');
        this.reset();
        displayInOrder(); // Show updated list
        studentTree.visualizeTree();

    } catch (error) {
        showToast(error.message, 'error');
    }
});

// Search student
function searchStudent() {
    try {
        const id = parseInt(document.getElementById('searchId').value);
        if (isNaN(id)) {
            throw new Error("Please enter a valid Student ID");
        }

        const student = studentTree.search(id);
        
        if (student) {
            displaySearchResult(student);
            showToast('Student found!', 'success');
        } else {
            showToast('Student not found!', 'error');
        }

    } catch (error) {
        showToast(error.message, 'error');
    }
}

// Display search result
function displaySearchResult(student) {
    const output = document.getElementById('output');
    output.innerHTML = `
        <div class="student-record" style="border-left-color: #10b981;">
            <h4>🔍 Search Result</h4>
            <p><strong>Student ID:</strong> ${student.id}</p>
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Grade/CGPA:</strong> ${student.grade}</p>
            <p><strong>Department:</strong> ${student.department}</p>
        </div>
    `;
}

// Delete student
function deleteStudent() {
    try {
        const id = parseInt(document.getElementById('searchId').value);
        if (isNaN(id)) {
            throw new Error("Please enter a valid Student ID");
        }

        studentTree.delete(id);
        
        showToast('Student deleted successfully!', 'success');
        document.getElementById('searchId').value = '';
        displayInOrder(); // Refresh display
        studentTree.visualizeTree();

    } catch (error) {
        showToast(error.message, 'error');
    }
}

// Display students in in-order
function displayInOrder() {
    const students = studentTree.inOrderTraversal();
    displayStudents(students, 'In-Order (Sorted by ID)');
}

// Display students in pre-order
function displayPreOrder() {
    const students = studentTree.preOrderTraversal();
    displayStudents(students, 'Pre-Order Traversal');
}

// Display students in post-order
function displayPostOrder() {
    const students = studentTree.postOrderTraversal();
    displayStudents(students, 'Post-Order Traversal');
}

// Display students in level-order
function displayLevelOrder() {
    const students = studentTree.levelOrderTraversal();
    displayStudents(students, 'Level-Order (Breadth-First)');
}

// Generic display function
function displayStudents(students, title) {
    const output = document.getElementById('output');
    
    if (students.length === 0) {
        output.innerHTML = '<p class="placeholder">No records to display. Add students to get started!</p>';
        return;
    }

    let html = `<h3 style="color: #2563eb; margin-bottom: 15px;">${title}</h3>`;
    
    students.forEach((student, index) => {
        html += `
            <div class="student-record">
                <h4>Student #${index + 1}</h4>
                <p><strong>ID:</strong> ${student.id}</p>
                <p><strong>Name:</strong> ${student.name}</p>
                <p><strong>Grade/CGPA:</strong> ${student.grade}</p>
                <p><strong>Department:</strong> ${student.department}</p>
            </div>
        `;
    });
    
    output.innerHTML = html;
}

// ============================================================================
// SAMPLE DATA LOADER - For demonstration purposes
// ============================================================================

function loadSampleData() {
    try {
        const sampleStudents = [
            new Student(50, "Alice Johnson", 8.5, "Computer Science"),
            new Student(30, "Bob Smith", 7.8, "Electronics"),
            new Student(70, "Charlie Brown", 9.1, "Mechanical"),
            new Student(20, "Diana Prince", 8.9, "Computer Science"),
            new Student(40, "Ethan Hunt", 7.5, "Civil"),
            new Student(60, "Fiona Apple", 8.2, "Electrical"),
            new Student(80, "George Martin", 9.3, "Computer Science"),
            new Student(10, "Hannah Montana", 8.7, "Chemical"),
            new Student(90, "Ian Malcolm", 7.9, "Biotechnology"),
            new Student(25, "Julia Roberts", 8.4, "Computer Science")
        ];

        sampleStudents.forEach(student => {
            studentTree.insert(student);
        });

        showToast('Sample data loaded successfully!', 'success');
        displayInOrder();
        studentTree.visualizeTree();

    } catch (error) {
        showToast('Error loading sample data: ' + error.message, 'error');
    }
}

// ============================================================================
// ADDITIONAL ADVANCED FEATURES
// ============================================================================

// Find minimum and maximum student ID
function findMinMaxStudent() {
    if (studentTree.root === null) {
        showToast('Tree is empty!', 'error');
        return;
    }

    let minNode = studentTree.root;
    while (minNode.left !== null) {
        minNode = minNode.left;
    }

    let maxNode = studentTree.root;
    while (maxNode.right !== null) {
        maxNode = maxNode.right;
    }

    const output = document.getElementById('output');
    output.innerHTML = `
        <h3 style="color: #2563eb; margin-bottom: 15px;">Min/Max Students by ID</h3>
        <div class="student-record" style="border-left-color: #10b981;">
            <h4>📉 Minimum ID Student</h4>
            <p><strong>ID:</strong> ${minNode.student.id}</p>
            <p><strong>Name:</strong> ${minNode.student.name}</p>
            <p><strong>Grade:</strong> ${minNode.student.grade}</p>
            <p><strong>Department:</strong> ${minNode.student.department}</p>
        </div>
        <div class="student-record" style="border-left-color: #ef4444;">
            <h4>📈 Maximum ID Student</h4>
            <p><strong>ID:</strong> ${maxNode.student.id}</p>
            <p><strong>Name:</strong> ${maxNode.student.name}</p>
            <p><strong>Grade:</strong> ${maxNode.student.grade}</p>
            <p><strong>Department:</strong> ${maxNode.student.department}</p>
        </div>
    `;
}

// Search by department
function searchByDepartment(department) {
    const allStudents = studentTree.inOrderTraversal();
    const filtered = allStudents.filter(s => 
        s.department.toLowerCase().includes(department.toLowerCase())
    );
    
    if (filtered.length > 0) {
        displayStudents(filtered, `Students in ${department}`);
        showToast(`Found ${filtered.length} student(s)`, 'success');
    } else {
        showToast('No students found in this department', 'error');
    }
}

// Find students with grade above threshold
function findTopStudents(threshold) {
    const allStudents = studentTree.inOrderTraversal();
    const topStudents = allStudents.filter(s => s.grade >= threshold);
    
    if (topStudents.length > 0) {
        displayStudents(topStudents, `Students with Grade >= ${threshold}`);
        showToast(`Found ${topStudents.length} top student(s)`, 'success');
    } else {
        showToast('No students found above this threshold', 'error');
    }
}

// Clear all records
function clearAllRecords() {
    if (confirm('Are you sure you want to delete all student records?')) {
        studentTree.root = null;
        studentTree.rotationCount = 0;
        studentTree.updateStatistics();
        studentTree.visualizeTree();
        displayInOrder();
        showToast('All records cleared!', 'info');
    }
}

// ============================================================================
// DOM CONTENT LOADED EVENT
// ============================================================================

window.addEventListener('DOMContentLoaded', function() {
    // Add sample data button to header
    const header = document.querySelector('header');
    const buttonContainer = document.createElement('div');
    buttonContainer.style.marginTop = '15px';
    buttonContainer.style.display = 'flex';
    buttonContainer.style.gap = '10px';
    buttonContainer.style.justifyContent = 'center';
    buttonContainer.style.flexWrap = 'wrap';
    
    const sampleDataBtn = document.createElement('button');
    sampleDataBtn.textContent = '📚 Load Sample Data';
    sampleDataBtn.className = 'btn btn-info';
    sampleDataBtn.style.padding = '10px 20px';
    sampleDataBtn.onclick = loadSampleData;
    
    const minMaxBtn = document.createElement('button');
    minMaxBtn.textContent = '🔍 Find Min/Max';
    minMaxBtn.className = 'btn btn-secondary';
    minMaxBtn.style.padding = '10px 20px';
    minMaxBtn.onclick = findMinMaxStudent;
    
    const clearBtn = document.createElement('button');
    clearBtn.textContent = '🗑️ Clear All';
    clearBtn.className = 'btn btn-danger';
    clearBtn.style.padding = '10px 20px';
    clearBtn.onclick = clearAllRecords;
    
    buttonContainer.appendChild(sampleDataBtn);
    buttonContainer.appendChild(minMaxBtn);
    buttonContainer.appendChild(clearBtn);
    header.appendChild(buttonContainer);
    
    // Initial display
    displayInOrder();
});

// ============================================================================
// UTILITY FUNCTIONS FOR DEBUGGING (C++ style debugging)
// ============================================================================

// Print tree structure (for console debugging)
function printTree() {
    console.log("=== AVL Tree Structure ===");
    console.log("Total Nodes:", studentTree.countNodes());
    console.log("Tree Height:", studentTree.getTreeHeight());
    console.log("Root Balance Factor:", studentTree.getRootBalanceFactor());
    console.log("Total Rotations:", studentTree.rotationCount);
    console.log("\nIn-Order Traversal:");
    studentTree.inOrderTraversal().forEach(s => console.log(s.toString()));
}

// Verify AVL property (for testing)
function verifyAVLProperty() {
    let isValid = true;
    
    function checkNode(node) {
        if (node === null) return true;
        
        const balance = studentTree.getBalanceFactor(node);
        if (Math.abs(balance) > 1) {
            console.error(`AVL property violated at node ${node.student.id}`);
            isValid = false;
        }
        
        return checkNode(node.left) && checkNode(node.right);
    }
    
    checkNode(studentTree.root);
    
    if (isValid) {
        console.log("✅ AVL property is maintained correctly");
    } else {
        console.log("❌ AVL property is violated!");
    }
    
    return isValid;
}

// Export for console access
window.studentTree = studentTree;
window.printTree = printTree;
window.verifyAVLProperty = verifyAVLProperty;

console.log("🎓 Student Records Management System Loaded");
console.log("Access tree via: window.studentTree");
console.log("Debug with: printTree() or verifyAVLProperty()");