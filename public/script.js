import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  signOut,
  onAuthStateChanged,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXemo5XbyH2YAns5e0TDKPr-HQmvLhw7s",
  authDomain: "java-pro-c2640.firebaseapp.com",
  projectId: "java-pro-c2640",
  storageBucket: "java-pro-c2640.firebasestorage.app",
  messagingSenderId: "438835032745",
  appId: "1:438835032745:web:7d43ca245fd3d22649efb8",
  measurementId: "G-C6L1CNEWBV",
};

// --- Firebase Initialization ---
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

let userId = null;
let unsubscribeFromProgress = null;

// Core Java Content - Your learning topics
const coreJavaConcepts = [
  // --- Java Basics ---
  {
    title: "Level 1: Introduction to Java 📜",
    content: `Java is a high-level, class-based, object-oriented programming language known for its **"write once, run anywhere" (WORA)** philosophy. This means a Java program can run on any device with a Java Virtual Machine (JVM), regardless of its operating system.`,
  },
  {
    title: "Level 2: Download and Install Java 🛠️",
    content: `Before you can write and run Java code, you need to set up your environment. This involves downloading the latest version of the Java Development Kit (JDK) and configuring your system's path.`,
  },
  {
    title: "Level 3: JDK vs JRE vs JVM ⚙️",
    content: `This is a fundamental concept. The **JDK** is your full development kit (compiler, debugger, etc.). The **JRE** is the runtime environment to run your code, and the **JVM** is the abstract machine that makes Java portable.
    <br><br>
    **Practice Problem:** Explain the role of each component and their relationship.
    <a href="https://www.geeksforgeeks.org/difference-between-jdk-jre-and-jvm/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 4: Identifiers 🏷️",
    content: `Identifiers are names given to classes, methods, variables, and packages. They must start with a letter, dollar sign ($), or underscore (_), followed by letters, digits, dollar signs, or underscores.`,
  },
  {
    title: "Level 5: Keywords 🔑",
    content:
      `Keywords are reserved words in Java that have a predefined meaning. Examples include ` +
      "`class`" +
      `, ` +
      "`public`" +
      `, ` +
      "`static`" +
      `, ` +
      "`void`" +
      `, etc. You cannot use them as identifiers.`,
  },
  {
    title: "Level 6: Quiz: Java Basics and Identifiers",
    content: `Test your knowledge on the basics of Java, its components, and the rules for creating identifiers and keywords.
    <br><br>
    **Practice Problem:** Identify the invalid identifiers from a given list.
    <a href="https://www.geeksforgeeks.org/java-keywords/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 7: Data Types 📦",
    content: `Data types are classifications that specify the kind of value a variable can hold. Java has two main categories: primitive and non-primitive.`,
  },
  {
    title: "Level 8: Variables ✨",
    content: `Variables are memory locations used to store data. Before you can use a variable, you must declare it with a specific data type.
    <br><br>
    **Example:**
    <pre class="bg-gray-100 p-4 rounded-lg mt-2 overflow-auto">
    <code>int age = 25; // Declares a variable of type int
    String name = "Alice"; // Declares a variable of type String</code>
    </pre>`,
  },
  {
    title: "Level 9: Operators ➗",
    content: `Operators are special symbols that perform operations on variables and values. This includes arithmetic (+, -, *, /), relational (==, !=, >, <), logical (&&, ||), and assignment (=) operators.`,
  },
  {
    title: "Level 10: Quiz: Variables and Operators",
    content: `Challenge yourself with questions on variables, data types, and the different types of operators in Java.
    <br><br>
    **Practice Problem:** Write a program to evaluate a complex expression using different operators.
    <a href="https://www.geeksforgeeks.org/operators-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 11: Decision Making (if, if-else, switch) 🚦",
    content:
      `Decision-making statements allow your program to execute different blocks of code based on conditions. The ` +
      "`if-else`" +
      ` and ` +
      "`switch`" +
      ` statements are key for this.`,
  },
  {
    title: "Level 12: Loops 🔄",
    content:
      `Loops are used to execute a block of code repeatedly. The three main types are the ` +
      "`for`" +
      ` loop, ` +
      "`while`" +
      ` loop, and ` +
      "`do-while`" +
      ` loop.`,
  },
  {
    title: "Level 13: Jump Statements (break, continue) 🛑",
    content:
      `Jump statements control the flow of loops. ` +
      "`break`" +
      ` exits the loop entirely, while ` +
      "`continue`" +
      ` skips the current iteration and moves to the next one.`,
  },
  {
    title: "Level 14: Quiz: Control Statements and Loops",
    content:
      `Test your understanding of decision-making, loops, and jump statements by solving a series of questions.
    <br><br>
    **Practice Problem:** Write a program to find if a number is prime using a ` +
      "`for`" +
      ` loop and a ` +
      "`break`" +
      ` statement.
    <a href="https://www.geeksforgeeks.org/java-if-else-if-ladder/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 15: Project: Number Guessing Game 🎲",
    content: `Apply your knowledge of variables, conditionals, and loops to create a fun, interactive number guessing game.
    <br><br>
    **Practice Problem:** Build a simple program where the computer picks a random number and the user has to guess it.
    <a href="https://www.geeksforgeeks.org/java-number-guessing-game/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },

  // --- Java Methods ---
  {
    title: "Level 16: Introduction to Methods 🛠️",
    content: `A method is a block of code that performs a specific task. Defining methods helps organize your code, make it reusable, and easier to debug.`,
  },
  {
    title: "Level 17: Static vs Instance Methods 👥",
    content: `**Static methods** belong to the class and are called on the class itself, not on an object. **Instance methods** belong to an object of the class and require an object to be called.`,
  },
  {
    title: "Level 18: Access Modifiers 🛡️",
    content:
      `Access modifiers control the visibility of classes, methods, and variables. The main ones are ` +
      "`public`" +
      `, ` +
      "`private`" +
      `, ` +
      "`protected`" +
      `, and default.`,
  },
  {
    title: "Level 19: Command Line Arguments 💻",
    content:
      `Command line arguments are values passed to a Java program when it's run from the console. They are stored in a ` +
      "`String`" +
      ` array passed to the ` +
      "`main`" +
      ` method.`,
  },
  {
    title: "Level 20: Variable Arguments (Varargs) ➡️",
    content: `Varargs allow a method to accept a variable number of arguments of the same type. This makes methods more flexible.
    <br><br>
    **Practice Problem:** Write a method that calculates the sum of any number of integers passed to it using varargs.
    <a href="https://www.geeksforgeeks.org/variable-arguments-varargs-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 21: Quiz: Methods",
    content: `Review your understanding of different method types, access modifiers, and argument passing with this quiz.`,
  },

  // --- Java Arrays ---
  {
    title: "Level 22: Introduction to Arrays 💾",
    content: `An array is a fixed-size container that holds a collection of elements of the same data type. Elements are stored in contiguous memory locations and are accessed by their index.`,
  },
  {
    title: "Level 23: Declare and Initialize Arrays 📝",
    content: `Learn how to create an array and assign values to its elements. You can initialize it at the time of declaration or later.
    <br><br>
    **Practice Problem:** Declare an integer array of size 5 and store the first 5 multiples of 3 in it.
    <a href="https://www.geeksforgeeks.org/arrays-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 24: Multi-Dimensional Arrays 🟩",
    content: `A multi-dimensional array is an array of arrays. The most common is a 2D array, which represents a grid or a matrix.
    <br><br>
    **Practice Problem:** Create a 3x3 matrix and print its elements.
    <a href="https://www.geeksforgeeks.org/multidimensional-arrays-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 25: Quiz: Java Arrays",
    content: `Test your knowledge on array declaration, initialization, and how to access elements.`,
  },
  {
    title: "Level 26: Jagged Arrays 📐",
    content: `A jagged array is an array of arrays where the length of each inner array can be different. This is useful for representing data that doesn't fit a standard rectangular grid.
    <br><br>
    **Practice Problem:** Create a jagged array to store student grades for three different classes, where each class has a different number of students.
    <a href="https://www.geeksforgeeks.org/jagged-arrays-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 27: Arrays Class 📚",
    content:
      `The ` +
      "`java.util.Arrays`" +
      ` class provides many useful static methods for manipulating arrays, such as ` +
      "`sort()`" +
      `, ` +
      "`binarySearch()`" +
      `, and ` +
      "`toString()`" +
      `.`,
  },
  {
    title: "Level 28: Final Arrays 🚫",
    content:
      `When an array is declared as ` +
      "`final`" +
      `, you cannot reassign the reference to a new array. However, you can still change the elements inside the array.`,
  },
  {
    title: "Level 29: Java Array Programs",
    content: `Apply your knowledge to solve common array problems.
    <br><br>
    **Practice Problem:** Write a program to find the largest and smallest element in an array.
    <a href="https://www.geeksforgeeks.org/java-program-to-find-largest-and-smallest-element-in-an-array/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 30: Quiz: Array Programs",
    content: `A quiz to assess your ability to solve problems involving arrays, multi-dimensional arrays, and jagged arrays.`,
  },
  {
    title: "Level 31: Project: Tic-Tac-Toe Game 🎮",
    content: `Build a Tic-Tac-Toe game using a 2D array to represent the game board. This project will solidify your understanding of multi-dimensional arrays and conditional logic.
    <br><br>
    **Practice Problem:** Create a game board and a function to check for a winning condition.
    <a href="https://www.geeksforgeeks.org/tic-tac-toe-game-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },

  // --- Java Strings ---
  {
    title: "Level 32: Introduction to Strings 🔤",
    content:
      `In Java, a ` +
      "`String`" +
      ` is an object that represents a sequence of characters. It is an immutable object, meaning its value cannot be changed after creation.`,
  },
  {
    title: "Level 33: Why Strings are Immutable? 🛡️",
    content: `Strings are made immutable for reasons of security, thread safety, and efficiency. Immutability allows them to be used in concepts like the string constant pool.`,
  },
  {
    title: "Level 34: String Concatenation 🖇️",
    content:
      `Learn how to combine two or more strings using the ` +
      "`+`" +
      ` operator or the ` +
      "`concat()`" +
      ` method.
    <br><br>
    **Practice Problem:** Concatenate a first name and last name to form a full name.
    <a href="https://www.geeksforgeeks.org/java-string-concatenation-method/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 35: Quiz: String Basics",
    content: `Test your basic knowledge of strings, immutability, and concatenation.`,
  },
  {
    title: "Level 36: String Class 📚",
    content:
      `The ` +
      "`String`" +
      ` class provides a variety of methods for manipulating strings, such as ` +
      "`length()`" +
      `, ` +
      "`charAt()`" +
      `, and ` +
      "`substring()`" +
      `.`,
  },
  {
    title: "Level 37: StringBuffer Class 🧵",
    content:
      `The ` +
      "`StringBuffer`" +
      ` class represents a mutable (changeable) sequence of characters. It is thread-safe, which makes it suitable for multi-threaded environments but slightly slower.`,
  },
  {
    title: "Level 38: StringBuilder Class ⚡",
    content:
      `The ` +
      "`StringBuilder`" +
      ` class is also mutable, but it is not thread-safe. This makes it faster and a better choice for single-threaded applications.
    <br><br>
    **Practice Problem:** Use a ` +
      "`StringBuilder`" +
      ` to reverse a string.
    <a href="https://www.geeksforgeeks.org/stringbuilder-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 39: Quiz: String Classes",
    content:
      `A quiz to differentiate between the ` +
      "`String`" +
      `, ` +
      "`StringBuffer`" +
      `, and ` +
      "`StringBuilder`" +
      ` classes and their use cases.`,
  },
  {
    title: "Level 40: Strings vs StringBuffer vs StringBuilder",
    content: `A detailed comparison of these three classes, highlighting their differences in terms of mutability, thread safety, and performance.`,
  },
  {
    title: "Level 41: Java String Programs",
    content: `Put your string knowledge to the test by solving popular string manipulation problems.
    <br><br>
    **Practice Problem:** Check if a given string is a palindrome.
    <a href="https://www.geeksforgeeks.org/problems/palindrome-string0817/1" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },

  // --- Java OOP Concepts ---
  {
    title: "Level 42: What are OOP Concepts? 🧠",
    content: `Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects," which can contain data and code to manipulate that data. The main principles are Abstraction, Encapsulation, Inheritance, and Polymorphism.`,
  },
  {
    title: "Level 43: Classes and Objects 🧱",
    content:
      `A **class** is a blueprint, and an **object** is a real-world instance of that class. You create objects from classes.
    <br><br>
    **Practice Problem:** Create a ` +
      "`Car`" +
      ` class and an object of that class, then access its properties.
    <a href="https://www.geeksforgeeks.org/classes-and-objects-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 44: Quiz: Classes and Objects",
    content: `Test your understanding of the relationship between classes, objects, and how to define them.`,
  },
  {
    title: "Level 45: Constructors 🏗️",
    content: `A constructor is a special method used to initialize objects. It is called automatically when an object is created.
    <br><br>
    **Practice Problem:** Create a parameterized constructor to set initial values for an object's fields.
    <a href="https://www.geeksforgeeks.org/constructors-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 46: Quiz: Constructors",
    content: `Assess your knowledge of different types of constructors and when to use them.`,
  },
  {
    title: "Level 47: Object Class 📦",
    content:
      `The ` +
      "`Object`" +
      ` class is the superclass of all classes in Java. Every class in Java, either directly or indirectly, inherits from the ` +
      "`Object`" +
      ` class.`,
  },
  {
    title: "Level 48: Abstraction ☁️",
    content: `Abstraction is the principle of hiding complex implementation details and showing only the essential features to the user. This is achieved using abstract classes and interfaces.`,
  },
  {
    title: "Level 49: Encapsulation 🔒",
    content:
      `Encapsulation is the bundling of data and the methods that operate on that data into a single unit. It protects data from being accessed directly by outside code. This is usually done by making fields ` +
      "`private`" +
      ` and using public ` +
      "`get`" +
      ` and ` +
      "`set`" +
      ` methods.`,
  },
  {
    title: "Level 50: Inheritance 🧬",
    content:
      `Inheritance allows one class to inherit the fields and methods of another. The ` +
      "`extends`" +
      ` keyword is used to create an "is-a" relationship (e.g., a ` +
      "`Dog`" +
      ` is an ` +
      "`Animal`" +
      `).`,
  },
  {
    title: "Level 51: Quiz: Inheritance and Abstraction",
    content: `Test your understanding of how abstraction and inheritance work together in Java OOP.`,
  },
  {
    title: "Level 52: Polymorphism 🎭",
    content: `Polymorphism means "many forms." It allows objects to take on different forms depending on the context.`,
  },
  {
    title: "Level 53: Compile-Time Polymorphism (Method Overloading) 🖋️",
    content:
      `Method overloading is a form of polymorphism where multiple methods in the same class have the same name but different parameters. The correct method is determined at compile time.
    <br><br>
    **Practice Problem:** Create a class with overloaded ` +
      "`add`" +
      ` methods for integers and doubles.
    <a href="https://www.geeksforgeeks.org/method-overloading-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 54: Runtime Polymorphism (Method Overriding) 🚀",
    content: `Method overriding occurs when a subclass provides a specific implementation for a method that is already defined in its parent class. The correct method is determined at runtime.
    <br><br>
    **Practice Problem:** Create a class hierarchy with an overridden method that prints a different message in the child class.
    <a href="https://www.geeksforgeeks.org/method-overriding-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 55: Packages 📦",
    content: `Packages are used to group related classes and interfaces. They help organize code and prevent naming conflicts.
    <br><br>
    **Practice Problem:** Create two packages and a class in each to understand how to import and use them.
    <a href="https://www.geeksforgeeks.org/packages-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 56: Quiz: Polymorphism and Packages",
    content: `A quiz to review polymorphism and how packages work.`,
  },
  {
    title: "Level 57: Project: Simple Banking Application 🏦",
    content:
      `Apply OOP principles to create a simple banking application with classes for ` +
      "`Account`" +
      `, ` +
      "`Customer`" +
      `, and methods for deposit, withdrawal, etc.
    <br><br>
    **Practice Problem:** Design the class structure and implement the core functionality.
    <a href="https://www.geeksforgeeks.org/java-project-simple-banking-application-using-oops/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },

  // --- Java Interfaces ---
  {
    title: "Level 58: Java Interfaces 💻",
    content: `An interface is a blueprint of a class. It can contain method signatures and constants. A class that implements an interface must provide an implementation for all its methods.`,
  },
  {
    title: "Level 59: Interfaces and Inheritance 🧬",
    content: `An interface can extend another interface. A class can implement multiple interfaces, allowing for a form of multiple inheritance.`,
  },
  {
    title: "Level 60: Class vs Interface 🆚",
    content: `A class can be instantiated, while an interface cannot. A class can extend only one class, but it can implement multiple interfaces.`,
  },
  {
    title: "Level 61: Quiz: Interfaces",
    content: `Test your knowledge on the fundamental concepts of interfaces and their differences from classes.`,
  },
  {
    title: "Level 62: Functional Interface ✅",
    content: `A functional interface is an interface that has only one abstract method. They are used for lambda expressions and method references.`,
  },
  {
    title: "Level 63: Nested Interface  nesting",
    content: `An interface can be declared inside a class or another interface. This is known as a nested interface.`,
  },
  {
    title: "Level 64: Marker Interface ✍️",
    content:
      `A marker interface is an empty interface that has no methods or fields. It's used to tag a class with a specific capability, such as ` +
      "`Serializable`" +
      `.`,
  },
  {
    title: "Level 65: Comparator Interface ⚖️",
    content:
      `The ` +
      "`Comparator`" +
      ` interface is used to define a custom comparison logic for objects. This allows you to sort objects based on different criteria.
    <br><br>
    **Practice Problem:** Sort a list of objects based on a specific field using a ` +
      "`Comparator`" +
      `.`,
  },
  {
    title: "Level 66: Quiz: Interface types and Comparator",
    content:
      `A quiz to check your understanding of different interface types and the ` +
      "`Comparator`" +
      ` interface.`,
  },
  {
    title: "Level 67: Project: Employee Management System 🧑‍💼",
    content:
      `Apply your knowledge of interfaces and OOP to build a system that manages employees with different roles and responsibilities.
    <br><br>
    **Practice Problem:** Create interfaces for roles like ` +
      "`Manager`" +
      ` and ` +
      "`Developer`" +
      ` and implement them in respective classes.
    <a href="https://www.geeksforgeeks.org/employee-management-system-using-oops-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },

  // --- Java Collections ---
  {
    title: "Level 68: Java Collection Framework 🗂️",
    content: `The Java Collections Framework is a set of interfaces and classes for storing and manipulating groups of objects. It provides a unified architecture for data management.`,
  },
  {
    title: "Level 69: Collections Class 📦",
    content:
      `The ` +
      "`Collections`" +
      ` class (note the 's') provides static utility methods that can be used on various collections, such as sorting, shuffling, and finding min/max.`,
  },
  {
    title: "Level 70: Collection Interface 🤝",
    content: `The root of the collection hierarchy. It defines basic operations like adding, removing, and iterating over elements.`,
  },
  {
    title: "Level 71: Quiz: Collection",
    content:
      `Test your understanding of the core collection concepts and the differences between the ` +
      "`Collections`" +
      ` class and the ` +
      "`Collection`" +
      ` interface.`,
  },
  {
    title: "Level 72: List Interface 📋",
    content:
      `The ` +
      "`List`" +
      ` interface represents an ordered collection that can contain duplicate elements. It provides index-based access.`,
  },
  {
    title: "Level 73: ArrayList 📝",
    content:
      `The ` +
      "`ArrayList`" +
      ` is a dynamic array implementation of the ` +
      "`List`" +
      ` interface. It provides fast random access.`,
  },
  {
    title: "Level 74: LinkedList 🔗",
    content:
      `The ` +
      "`LinkedList`" +
      ` is a doubly linked list implementation of the ` +
      "`List`" +
      ` interface. It's efficient for insertions and deletions in the middle of the list.
    <br><br>
    **Practice Problem:** Implement a ` +
      "`LinkedList`" +
      ` and perform insertions and deletions at various positions.
    <a href="https://www.geeksforgeeks.org/implementing-a-linked-list-in-java-using-class/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 75: Quiz: List, ArrayList, LinkedList",
    content:
      `A quiz to help you decide when to use a ` +
      "`List`" +
      `, ` +
      "`ArrayList`" +
      `, or ` +
      "`LinkedList`" +
      ` based on a given scenario.`,
  },
  {
    title: "Level 76: Set Interface 🧩",
    content:
      `The ` +
      "`Set`" +
      ` interface represents a collection that contains **no duplicate elements**. It doesn't maintain an insertion order.`,
  },
  {
    title: "Level 77: HashSet ⚡",
    content:
      `The ` +
      "`HashSet`" +
      ` is an efficient implementation of the ` +
      "`Set`" +
      ` interface that uses a hash table for storage. It offers fast insertion, deletion, and searching.
    <br><br>
    **Practice Problem:** Create a ` +
      "`HashSet`" +
      ` and try to add duplicate elements. Observe the result.
    <a href="https://www.geeksforgeeks.org/hashset-in-java/" target="_blank" class="text-blue-500 hover:underline">GeeksforGeeks Link</a>`,
  },
  {
    title: "Level 78: TreeSet 🌳",
    content:
      `The ` +
      "`TreeSet`" +
      ` is a sorted implementation of the ` +
      "`Set`" +
      ` interface. It stores elements in a sorted order based on their natural ordering or a custom ` +
      "`Comparator`" +
      `.`,
  },
  {
    title: "Level 79: Quiz: Set and HashSet",
    content:
      `A quiz to test your understanding of sets and their primary implementation, ` +
      "`HashSet`" +
      `.`,
  },
  {
    title: "Level 80: Queue Interface ➡️",
    content:
      `The ` +
      "`Queue`" +
      ` interface is a collection designed for holding elements prior to processing. It follows the **FIFO (First-In, First-Out)** principle.`,
  },
  {
    title: "Level 81: Priority Queue 👑",
    content:
      `The ` +
      "`PriorityQueue`" +
      ` is an unbounded queue that orders its elements according to their natural ordering or a custom ` +
      "`Comparator`" +
      `. Elements with higher priority are served first.`,
  },
  {
    title: "Level 82: Deque Interface 🔄",
    content:
      `A ` +
      "`Deque`" +
      ` (Double-ended queue) is a collection that allows elements to be added or removed from both the front and the back.`,
  },
  {
    title: "Level 149: Quiz on DP",
    content: `Test your understanding of dynamic programming concepts.`,
  },
  {
    title: "Level 150: Final Quest: Congratulations! 🎉",
    content: `You have completed all 150 levels of the Java Quest and have a solid understanding of Core Java, OOP, and DSA. You are now a Java Quest Master! 🏆 You are ready to build real-world applications. Good luck on your next coding adventure! 🚀`,
  },
];

// UI elements
const authUiEl = document.getElementById("auth-ui");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const guestLoginBtn = document.getElementById("guest-login-btn");
const userUiEl = document.getElementById("user-ui");
const usernameEl = document.getElementById("username");
const logoutBtn = document.getElementById("logout-btn");
const startQuestBtn = document.getElementById("start-quest-btn");

const mainContentEl = document.getElementById("main-content");
const aboutContentEl = document.getElementById("about-content");
const contactContentEl = document.getElementById("contact-content");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.getElementById("contact-form");

const progressEl = document.getElementById("progress-bar");
const progressTextEl = document.getElementById("progress-text");
const topicTitleEl = document.getElementById("topic-title");
const topicContentEl = document.getElementById("topic-content");
const nextTopicBtn = document.getElementById("next-topic-btn");
const modalOverlayEl = document.getElementById("modal-overlay");
const loginModalEl = document.getElementById("login-modal");
const signupModalEl = document.getElementById("signup-modal");
const closeModals = document.querySelectorAll(".close-modal");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const notificationBoxEl = document.getElementById("notification-box");

const mainMarketingContentEl = document.getElementById("main-marketing-content");
const learningContentEl = document.getElementById("learning-content");

let currentTopicIndex = 0;
let isLoggedIn = false;
unsubscribeFromProgress = null;
let isGuest = false;

// --- Helper Functions ---

function showModal(modal) {
  modalOverlayEl.classList.remove("hidden");
  modal.classList.remove("hidden");
}

function hideModal() {
  modalOverlayEl.classList.add("hidden");
  loginModalEl.classList.add("hidden");
  signupModalEl.classList.add("hidden");
}

function showNotification(message, colorClass) {
  notificationBoxEl.textContent = message;
  notificationBoxEl.classList.remove("hidden", "bg-red-500", "bg-green-500");
  notificationBoxEl.classList.add(colorClass);
  setTimeout(() => {
    notificationBoxEl.classList.add("hidden");
  }, 3000);
}

function updateUI(user) {
  if (user) {
    isLoggedIn = true;
    isGuest = user.isAnonymous;
    authUiEl.classList.add("hidden");
    userUiEl.classList.remove("hidden");
    usernameEl.textContent = isGuest ? "Guest User" : user.email;
    toggleMarketingContent(false);
    subscribeToProgress();
  } else {
    isLoggedIn = false;
    isGuest = false;
    authUiEl.classList.remove("hidden");
    userUiEl.classList.add("hidden");
    usernameEl.textContent = "";
    toggleMarketingContent(true);
    if (unsubscribeFromProgress) {
      unsubscribeFromProgress();
      unsubscribeFromProgress = null;
    }
  }
}

function toggleMarketingContent(show) {
  if (show) {
    mainMarketingContentEl.classList.remove("hidden");
    learningContentEl.classList.add("hidden");
  } else {
    mainMarketingContentEl.classList.add("hidden");
    learningContentEl.classList.remove("hidden");
  }
}

function renderTopic(index) {
  if (index >= coreJavaConcepts.length) {
    topicTitleEl.textContent = "Congratulations! 🎉";
    topicContentEl.innerHTML = `You have completed all the core concepts of Java. You're now a Java Quest Master! 🏆.`;
    nextTopicBtn.classList.add("hidden");
    return;
  }
  const topic = coreJavaConcepts[index];
  topicTitleEl.textContent = topic.title;
  topicContentEl.innerHTML = topic.content;
  nextTopicBtn.classList.remove("hidden");
}

function updateProgressBar(topicIndex) {
  const totalTopics = coreJavaConcepts.length;
  const progress = (topicIndex / totalTopics) * 100;
  progressEl.style.width = `${progress}%`;
  progressTextEl.textContent = `${topicIndex}/${totalTopics} topics completed`;
}

function showSection(sectionId) {
  const sections = [mainContentEl, aboutContentEl, contactContentEl];

  sections.forEach((section) => {
    section.classList.add("hidden");
  });

  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.remove("hidden");
  }

  navLinks.forEach((link) => {
    if (link.dataset.target === sectionId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// --- Firebase Functions ---
async function saveProgress(topicIndex) {
  if (!userId) {
    showNotification("Please log in to save your progress.", "bg-red-500");
    return;
  }
  try {
    const userDocRef = doc(db, "users", userId);
    await setDoc(
      userDocRef,
      {
        lastTopicIndex: topicIndex,
        completedAt: new Date(),
      },
      { merge: true }
    );
  } catch (error) {
    console.error("Error saving progress:", error);
  }
}

function subscribeToProgress() {
  if (unsubscribeFromProgress) {
    unsubscribeFromProgress();
  }
  if (!userId) {
    return;
  }

  const docRef = doc(db, "users", userId);
  unsubscribeFromProgress = onSnapshot(
    docRef,
    (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        currentTopicIndex = data.lastTopicIndex || 0;
      } else {
        currentTopicIndex = 0;
        saveProgress(0); // Save initial progress
      }
      renderTopic(currentTopicIndex);
      updateProgressBar(currentTopicIndex);
    },
    (error) => {
      console.error("Error subscribing to progress:", error);
      showNotification(
        "Failed to load progress. Please try again.",
        "bg-red-500"
      );
    }
  );
}

// --- Event Listeners ---
loginBtn.addEventListener("click", () => showModal(loginModalEl));
signupBtn.addEventListener("click", () => showModal(signupModalEl));
closeModals.forEach((btn) => btn.addEventListener("click", hideModal));
guestLoginBtn.addEventListener("click", async () => {
    try {
        await signInAnonymously(auth);
        showNotification("Logged in as Guest!", "bg-green-500");
    } catch (error) {
        console.error("Guest login failed:", error.message);
        showNotification(`Guest login failed: ${error.message}`, "bg-red-500");
    }
});
startQuestBtn.addEventListener("click", () => {
  showModal(signupModalEl);
});

logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
    showNotification("Logged out successfully.", "bg-green-500");
  } catch (error) {
    console.error("Error signing out:", error);
    showNotification("Error logging out.", "bg-red-500");
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = loginForm.email.value;
  const password = loginForm.password.value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    hideModal();
    showNotification("Login successful!", "bg-green-500");
  } catch (error) {
    console.error("Login failed:", error.message);
    showNotification(`Login failed: ${error.message}`, "bg-red-500");
  }
});

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = signupForm.email.value;
  const password = signupForm.password.value;
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    ); // User created and automatically logged in, save initial progress
    await saveProgress(0);
    hideModal();
    showNotification("Signup successful!", "bg-green-500");
  } catch (error) {
    console.error("Signup failed:", error.message);
    showNotification(`Signup failed: ${error.message}`, "bg-red-500");
  }
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showNotification("Message sent successfully!", "bg-green-500");
  contactForm.reset();
});

nextTopicBtn.addEventListener("click", () => {
  const newIndex = currentTopicIndex + 1;
  saveProgress(newIndex);
});

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(link.dataset.target);
  });
});

// --- Main Initialization ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    userId = user.uid;
    updateUI(user);
  } else {
    userId = null;
    updateUI(user);
  }
});

window.onload = () => {
  showSection("main-content");
};