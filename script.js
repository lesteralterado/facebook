// Facebook Clone - JavaScript

// ============================================
// JAVASCRIPT FUNDAMENTALS TUTORIAL
// ============================================

// --- 1. VARIABLES & DATATYPES ---

// Variables are containers for storing data values
// JavaScript has three ways to declare variables:

// let - block-scoped, can be reassigned
let userName = "John Doe"; // string datatype
let userAge = 25;          // number datatype
let isLoggedIn = true;     // boolean datatype
let userProfile = null;    // null datatype

// const - block-scoped, cannot be reassigned
const appName = "Facebook Clone"; // const string
const maxPostsPerDay = 10;         // const number

// var - function-scoped (older way, avoid using)
var legacyVariable = "old way";

// DATATYPES IN JAVASCRIPT:
// Primitive Types:
// - String: "Hello" or 'Hello'
// - Number: 42, 3.14
// - Boolean: true, false
// - Undefined: variable declared but not assigned
// - Null: intentional absence of value
// - Symbol: unique identifier
// - BigInt: large integers

// Reference Types:
// - Object: { name: "John", age: 25 }
// - Array: [1, 2, 3, 4, 5]
// - Function: function() {}

// Example of checking datatypes:
console.log("DataType Examples:");
console.log(typeof userName);      // "string"
console.log(typeof userAge);      // "number"
console.log(typeof isLoggedIn);   // "boolean"
console.log(typeof userProfile);  // "object" (null shows as object - JavaScript quirk)

// Template Literals (modern string formatting)
let greeting = `Hello, ${userName}! You are ${userAge} years old.`;
console.log(greeting);

// --- 2. LOOPS ---

// Loops repeat code multiple times

// FOR LOOP - when you know how many times to iterate
console.log("\n--- For Loop ---");
for (let i = 1; i <= 5; i++) {
    console.log(`Iteration number: ${i}`);
}

// WHILE LOOP - when condition is unknown
console.log("\n--- While Loop ---");
let count = 0;
while (count < 3) {
    console.log(`Count is: ${count}`);
    count++;
}

// DO-WHILE LOOP - executes at least once
console.log("\n--- Do-While Loop ---");
let num = 0;
do {
    console.log(`Number is: ${num}`);
    num++;
} while (num < 3);

// FOR...OF LOOP - iterates over array values
console.log("\n--- For...Of Loop ---");
const colors = ["blue", "green", "red", "yellow"];
for (let color of colors) {
    console.log(`Color: ${color}`);
}

// FOR...IN LOOP - iterates over object properties
console.log("\n--- For...In Loop ---");
const person = { name: "Alice", age: 30, city: "New York" };
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// ARRAY forEach METHOD - functional way to iterate
console.log("\n--- forEach Method ---");
const fruits = ["apple", "banana", "orange"];
fruits.forEach(function(fruit, index) {
    console.log(`Index ${index}: ${fruit}`);
});

// --- 3. IF-ELSE CONDITIONS ---

// Conditional statements execute code based on conditions

console.log("\n--- If-Else Conditions ---");

// Simple if statement
let temperature = 75;
if (temperature > 70) {
    console.log("It's a nice day!");
}

// if-else statement
let age = 17;
if (age >= 18) {
    console.log("You can vote!");
} else {
    console.log("You are too young to vote.");
}

// else-if chain
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// Ternary operator (shorthand for if-else)
let status = age >= 18 ? "adult" : "minor";
console.log(`Status: ${status}`);

// Switch statement - multiple conditions
console.log("\n--- Switch Statement ---");
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Weekend!");
}

// Logical operators
let hasAccount = true;
let isVerified = false;
if (hasAccount && isVerified) {
    console.log("Full access granted");
} else if (hasAccount || isVerified) {
    console.log("Limited access");
} else {
    console.log("No access");
}

// --- 4. OBJECTS ---

// Objects store key-value pairs

console.log("\n--- Objects ---");

// Creating an object
let user = {
    name: "Jane Smith",
    email: "jane@example.com",
    age: 28,
    isActive: true,
    // Method (function inside object)
    greet: function() {
        return `Hello, I'm ${this.name}!`;
    },
    // Computed property
    ["favorite" + "Color"]: "blue"
};

// Accessing object properties
console.log(user.name);           // Dot notation
console.log(user["email"]);       // Bracket notation
console.log(user.greet());        // Calling method
console.log(user.favoriteColor);  // Computed property

// Modifying objects
user.age = 29;                    // Update property
user.location = "California";    // Add new property
delete user.isActive;             // Delete property

// Object.keys() - get all keys
console.log("Object keys:", Object.keys(user));

// Object.values() - get all values
console.log("Object values:", Object.values(user));

// Object.entries() - get key-value pairs
console.log("Object entries:", Object.entries(user));

// Destructuring objects
let { name, email } = user;
console.log(`Destructured: ${name}, ${email}`);

// Spread operator (copy/merge objects)
let userCopy = { ...user, status: "online" };
console.log("Copied object:", userCopy);

// --- 5. ARRAYS ---

// Arrays store multiple values in order

console.log("\n--- Arrays ---");

// Creating arrays
let posts = ["First post", "Second post", "Third post"];     // String array
let numbers = [1, 2, 3, 4, 5];                                  // Number array
let mixed = ["text", 42, true, null, { id: 1 }];               // Mixed array

// Accessing array elements (zero-indexed)
console.log(posts[0]);    // "First post"
console.log(posts.length); // 3

// Adding/removing elements
posts.push("Fourth post");      // Add to end
posts.unshift("New post");    // Add to beginning
posts.pop();                    // Remove from end
posts.shift();                 // Remove from beginning

// Array methods
console.log("\nArray Methods:");

// map() - transform each element
let doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// filter() - filter elements by condition
let evens = numbers.filter(n => n % 2 === 0);
console.log("Evens:", evens);

// reduce() - reduce to single value
let sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);

// find() - find first matching element
let found = numbers.find(n => n > 3);
console.log("First > 3:", found);

// some() - check if any element matches
let hasEven = numbers.some(n => n % 2 === 0);
console.log("Has even?", hasEven);

// every() - check if all elements match
let allPositive = numbers.every(n => n > 0);
console.log("All positive?", allPositive);

// includes() - check if array contains value
console.log("Has 3?", numbers.includes(3));

// slice() - extract portion of array
console.log("Slice [1:3]:", numbers.slice(1, 3));

// splice() - add/remove elements
let months = ["Jan", "Feb", "March", "April"];
months.splice(2, 0, "February"); // Insert at index 2
console.log("Months:", months);

// concat() - merge arrays
let arr1 = [1, 2];
let arr2 = [3, 4];
console.log("Concat:", arr1.concat(arr2));

// sort() - sort array
let unsorted = [3, 1, 4, 1, 5];
console.log("Sorted:", unsorted.sort((a, b) => a - b));

// reverse() - reverse array
console.log("Reversed:", [...numbers].reverse());

// Array destructuring
let [first, second, ...rest] = numbers;
console.log(`First: ${first}, Second: ${second}, Rest: ${rest}`);

// ============================================
// END OF JAVASCRIPT FUNDAMENTALS TUTORIAL
// ============================================

// Post counter for unique IDs
let postIdCounter = 4;

// Toggle Like functionality
function toggleLike(button) {
    const post = button.closest('.post');
    const likeIcon = post.querySelector('.like-icon');
    const likeCount = post.querySelector('.like-count');
    const actionBtn = button;
    
    // Toggle liked state
    actionBtn.classList.toggle('liked');
    
    // Update icon
    const icon = actionBtn.querySelector('i');
    if (actionBtn.classList.contains('liked')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        
        // Update like count
        let currentCount = parseInt(likeCount.textContent.replace('K', '000'));
        if (isNaN(currentCount)) currentCount = 0;
        currentCount++;
        likeCount.textContent = currentCount >= 1000 ? 
            (currentCount / 1000).toFixed(1).replace('.0', '') + 'K' : 
            currentCount;
        
        // Update like icon
        likeIcon.classList.add('liked');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        
        // Update like count
        let currentCount = parseInt(likeCount.textContent.replace('K', '000'));
        if (isNaN(currentCount)) currentCount = 0;
        currentCount = Math.max(0, currentCount - 1);
        likeCount.textContent = currentCount >= 1000 ? 
            (currentCount / 1000).toFixed(1).replace('.0', '') + 'K' : 
            currentCount;
        
        // Update like icon
        likeIcon.classList.remove('liked');
    }
}

// Toggle Comment Section
function toggleCommentSection(button) {
    const post = button.closest('.post');
    const commentSection = post.querySelector('.comment-section');
    const commentInput = commentSection.querySelector('.comment-input');
    
    if (commentSection.style.display === 'none') {
        commentSection.style.display = 'block';
        commentInput.focus();
    } else {
        commentSection.style.display = 'none';
    }
}

// Handle comment submission
function handleCommentKeypress(event, input) {
    if (event.key === 'Enter' && input.value.trim() !== '') {
        addComment(input);
    }
}

// Add comment to post
function addComment(input) {
    const commentSection = input.closest('.comment-section');
    const commentsList = commentSection.querySelector('.comments-list');
    const commentText = input.value.trim();
    
    if (commentText === '') return;
    
    // Create comment element
    const comment = document.createElement('div');
    comment.className = 'comment';
    comment.innerHTML = `
        <img src="https://i.pravatar.cc/150?img=12" alt="" class="comment-avatar" style="float: left; margin-right: 8px;">
        <div class="comment-bubble">
            <div class="comment-author">John Doe</div>
            <div class="comment-text">${escapeHtml(commentText)}</div>
        </div>
        <div class="comment-actions">
            <span>Like</span>
            <span>Reply</span>
            <span>1m</span>
        </div>
    `;
    
    commentsList.appendChild(comment);
    input.value = '';
    
    // Update comment count
    const post = input.closest('.post');
    const statRight = post.querySelector('.stat-right');
    const commentSpan = statRight.querySelector('span:first-child');
    const currentComments = parseInt(commentSpan.textContent) || 0;
    commentSpan.textContent = `${currentComments + 1} comments`;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Share functionality
let currentSharePost = null;

function toggleShare(button) {
    const post = button.closest('.post');
    currentSharePost = post;
    const shareModal = document.getElementById('shareModal');
    shareModal.classList.add('active');
}

function closeShareModal() {
    const shareModal = document.getElementById('shareModal');
    shareModal.classList.remove('active');
    currentSharePost = null;
}

function confirmShare() {
    // Show success message
    alert('Post shared successfully!');
    closeShareModal();
}

// Close modal when clicking outside
document.getElementById('shareModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeShareModal();
    }
});

// Create Post Modal
function openCreatePostModal() {
    const modal = document.getElementById('createPostModal');
    modal.classList.add('active');
    document.getElementById('modalPostText').focus();
}

function closeCreatePostModal() {
    const modal = document.getElementById('createPostModal');
    modal.classList.remove('active');
    document.getElementById('modalPostText').value = '';
}

// Close modal when clicking outside
document.getElementById('createPostModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCreatePostModal();
    }
});

// Submit new post
function submitPost() {
    const postText = document.getElementById('modalPostText').value.trim();
    
    if (postText === '') {
        alert('Please write something to post!');
        return;
    }
    
    const postsContainer = document.getElementById('postsContainer');
    
    // Create new post element
    const newPost = document.createElement('div');
    newPost.className = 'post new-post';
    newPost.dataset.postId = postIdCounter++;
    
    newPost.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/150?img=12" alt="">
            <div class="post-info">
                <div class="post-author">John Doe</div>
                <div class="post-meta">
                    <span>Just now</span>
                    <span>·</span>
                    <i class="fas fa-globe-americas"></i>
                </div>
            </div>
            <div class="post-options">
                <i class="fas fa-ellipsis-h"></i>
            </div>
        </div>
        <div class="post-content">
            <p>${escapeHtml(postText)}</p>
        </div>
        <div class="post-stats">
            <div class="stat-left">
                <div class="like-icon">
                    <i class="fas fa-thumbs-up"></i>
                    <i class="fas fa-heart"></i>
                </div>
                <span class="like-count">0</span>
            </div>
            <div class="stat-right">
                <span>0 comments</span>
                <span>0 shares</span>
            </div>
        </div>
        <div class="post-actions">
            <div class="action-btn" onclick="toggleLike(this)">
                <i class="far fa-thumbs-up"></i>
                <span>Like</span>
            </div>
            <div class="action-btn" onclick="toggleCommentSection(this)">
                <i class="far fa-comment-alt"></i>
                <span>Comment</span>
            </div>
            <div class="action-btn" onclick="toggleShare(this)">
                <i class="far fa-share-square"></i>
                <span>Share</span>
            </div>
        </div>
        <div class="comment-section" style="display: none;">
            <div class="comment-input-area">
                <img src="https://i.pravatar.cc/150?img=12" alt="">
                <div class="comment-input-wrapper">
                    <input type="text" placeholder="Write a comment..." class="comment-input" onkeypress="handleCommentKeypress(event, this)">
                    <div class="comment-icons">
                        <i class="far fa-smile"></i>
                        <i class="fas fa-camera"></i>
                        <i class="fas fa-paperclip"></i>
                    </div>
                </div>
            </div>
            <div class="comments-list"></div>
        </div>
    `;
    
    // Insert at the beginning
    postsContainer.insertBefore(newPost, postsContainer.firstChild);
    
    // Close modal
    closeCreatePostModal();
    
    // Remove animation class after animation completes
    setTimeout(() => {
        newPost.classList.remove('new-post');
    }, 400);
}

// Navbar active state
document.querySelectorAll('.nav-icon').forEach(icon => {
    icon.addEventListener('click', function() {
        document.querySelectorAll('.nav-icon').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// Story click effect
document.querySelectorAll('.story:not(.create-story)').forEach(story => {
    story.addEventListener('click', function() {
        // Add view effect
        this.style.opacity = '0.7';
        setTimeout(() => {
            this.style.opacity = '1';
        }, 200);
    });
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCreatePostModal();
        closeShareModal();
    }
});

// Initialize - auto-open comment section for testing (optional)
// Uncomment below to test:
// document.addEventListener('DOMContentLoaded', () => {
//     const firstPost = document.querySelector('.post');
//     if (firstPost) {
//         const commentBtn = firstPost.querySelector('.action-btn:nth-child(2)');
//         if (commentBtn) commentBtn.click();
//     }
// });

// Privacy select styling
document.querySelectorAll('.privacy-select').forEach(select => {
    select.addEventListener('change', function() {
        this.style.color = '#050505';
    });
});

// Add hover effect to sponsored items
document.querySelectorAll('.sponsored-item').forEach(item => {
    item.addEventListener('click', function() {
        console.log('Clicked sponsored content');
    });
});

// Contact item click
document.querySelectorAll('.contact-item').forEach(contact => {
    contact.addEventListener('click', function() {
        const name = this.querySelector('span').textContent;
        console.log('Clicked on contact:', name);
    });
});

// Search functionality (basic)
document.querySelector('.search-box input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = this.value.trim();
        if (searchTerm) {
            alert(`Searching for: ${searchTerm}`);
            // In a real app, this would filter posts
        }
    }
});

// Image preview for post creation (optional enhancement)
document.getElementById('imageInput').addEventListener('change', function(e) {
    if (this.files && this.files[0]) {
        alert('Image selected! Opening post modal...');
        openCreatePostModal();
    }
});

document.getElementById('modalImageInput').addEventListener('change', function(e) {
    if (this.files && this.files[0]) {
        const fileName = this.files[0].name;
        alert(`Image "${fileName}" will be attached to your post`);
    }
});

// Add smooth scroll behavior to stories
const storiesContainer = document.querySelector('.stories-container');
let isDown = false;
let startX;
let scrollLeft;

storiesContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    storiesContainer.style.cursor = 'grabbing';
    startX = e.pageX - storiesContainer.offsetLeft;
    scrollLeft = storiesContainer.scrollLeft;
});

storiesContainer.addEventListener('mouseleave', () => {
    isDown = false;
    storiesContainer.style.cursor = 'pointer';
});

storiesContainer.addEventListener('mouseup', () => {
    isDown = false;
    storiesContainer.style.cursor = 'pointer';
});

storiesContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - storiesContainer.offsetLeft;
    const walk = (x - startX) * 2;
    storiesContainer.scrollLeft = scrollLeft - walk;
});

// Console message for developers
console.log('%c Facebook Clone ', 'background: #1877f2; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Built with HTML, CSS, and JavaScript ', 'background: #45bd62; color: white; padding: 5px; border-radius: 5px;');
