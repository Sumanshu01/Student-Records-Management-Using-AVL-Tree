# 🎓 Student Records Management System - AVL Tree

A web-based student records management application built with **AVL Tree** data structure for efficient insertion, deletion, and searching operations.

## 📋 Overview

This project demonstrates the implementation of an **AVL (Adelson-Velsky and Landis) Tree** using JavaScript and C++ concepts. It provides a user-friendly interface to manage student records with automatic tree balancing and real-time visualization.

### Key Features

- **Add Student Records**: Insert student data (ID, Name, Grade, Department) into the AVL tree
- **Search Operations**: Quickly find students by ID with O(log n) complexity
- **Delete Operations**: Remove student records with automatic tree rebalancing
- **Tree Traversals**: View records using multiple traversal methods:
  - In-Order (sorted by ID)
  - Pre-Order
  - Post-Order
  - Level-Order (BFS)
- **Real-time Statistics**: Monitor tree performance metrics
- **Tree Visualization**: Visual representation of the tree structure
- **Automatic Balancing**: Self-balancing AVL tree maintains optimal height

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and form structure
- **CSS3**: Modern responsive styling with animations
- **JavaScript**: AVL tree implementation using OOP concepts

## 📁 Project Structure

```
├── index.html       # Main HTML file with UI components
├── script.js        # AVL tree implementation and logic
├── styles.css       # Styling and animations
└── README.md        # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required

### Running the Application

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding student records!

## 💡 How to Use

### Adding a Student Record

1. Fill in the form with:
   - **Student ID**: Unique identifier (required)
   - **Name**: Student's full name
   - **Grade/CGPA**: Academic performance (0.00 - 10.00)
   - **Department**: Academic department/major
2. Click "Add Student" button
3. The tree automatically balances itself

### Searching for a Student

1. Enter the Student ID in the search field
2. Click "Search" button
3. View the student's complete record in the output area

### Deleting a Student

1. Enter the Student ID in the search field
2. Click "Delete" button
3. The tree rebalances automatically after deletion

### Viewing Tree Traversals

Click any of the traversal buttons to display all students in different orders:
- **In-Order**: Sorted sequence by Student ID
- **Pre-Order**: Parent before children (useful for copying tree)
- **Post-Order**: Children before parent (useful for deletion)
- **Level-Order**: Row-by-row visualization

## 📊 AVL Tree Statistics

The statistics panel displays:
- **Total Students**: Number of nodes in the tree
- **Tree Height**: Maximum depth from root to leaf
- **Balance Factor (Root)**: Difference between left and right subtree heights
- **Rotations Performed**: Count of rebalancing operations executed

## 🔄 AVL Tree Balancing

The tree maintains balance through rotations:

- **Single Right Rotation** (LL Case): When left subtree is too heavy on left
- **Single Left Rotation** (RR Case): When right subtree is too heavy on right
- **Left-Right Rotation** (LR Case): When left subtree is too heavy on right
- **Right-Left Rotation** (RL Case): When right subtree is too heavy on left

These operations ensure **O(log n)** time complexity for search, insert, and delete operations.

## 🎯 Time Complexity

| Operation | Complexity |
|-----------|-----------|
| Search    | O(log n)  |
| Insert    | O(log n)  |
| Delete    | O(log n)  |
| Traverse  | O(n)      |

## 📚 Learning Concepts

This project teaches:
- AVL Tree properties and self-balancing mechanisms
- Tree rotations and rebalancing algorithms
- Depth-first traversals (In-Order, Pre-Order, Post-Order)
- Breadth-first traversal (Level-Order)
- Object-oriented programming in JavaScript
- Data structure visualization

## 🎨 UI/UX Features

- Responsive grid layout that adapts to screen size
- Smooth animations and transitions
- Color-coded buttons for different operations
- Real-time statistics updates
- Clear visual feedback for operations
- Professional gradient background

## 📝 Code Structure

### Core Classes

**Student Class**
- Encapsulates student data
- Properties: id, name, grade, department
- Methods: toString()

**AVLNode Class**
- Node structure for the tree
- Properties: student, left, right, height

**AVLTree Class**
- Main tree implementation
- Key methods:
  - `insert()`: Add new student
  - `delete()`: Remove student
  - `search()`: Find student by ID
  - `rotateLeft()` / `rotateRight()`: Balancing operations
  - Traversal methods: inOrder(), preOrder(), postOrder(), levelOrder()

## ⚙️ Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- IE 11: ❌ Not supported (uses modern ES6 features)

## 🐛 Known Limitations

- Tree visualization is ASCII-based in the output area
- No persistent data storage (data resets on page refresh)
- Maximum practical tree size depends on browser memory

## 🔮 Future Enhancements

- Add data persistence (localStorage or backend database)
- Graphical tree visualization with canvas/SVG
- Export/import student records (CSV, JSON)
- Advanced filtering and sorting options
- Bulk operations (bulk insert, batch delete)
- Tree animation showing rotation operations
- Performance benchmarking tools

## 📖 Resources

- [AVL Tree Wikipedia](https://en.wikipedia.org/wiki/AVL_tree)
- [AVL Tree Visualization Tool](https://www.cs.usfca.edu/~galles/visualization/AVLtree.html)
- [Data Structures and Algorithms in JavaScript](https://github.com/trekhleb/javascript-algorithms)

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as an educational project to demonstrate AVL Tree data structure implementation in JavaScript with a practical student records management system.

## 🤝 Contributing

Feel free to fork this project and submit improvements! Some ideas:
- Better tree visualization
- Performance optimizations
- Additional features like batch operations
- Test suite for edge cases

---

**Happy Learning!** 🎓 This project is a great way to understand how self-balancing binary search trees work in practice.
