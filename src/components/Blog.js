// src/components/Blog.js
import React from "react";
import "./Blog.css";

function Blog() {
  const posts = [
    {
      title: "Getting Started with React",
      date: "September 15, 2025",
      author: "Shreya Singh",
      content:
        "React is a powerful JavaScript library for building user interfaces. It uses a component-based architecture, allowing developers to reuse code efficiently. A key feature is the Virtual DOM, which makes updates faster by rendering only the parts that change."
    },
    {
      title: "My Experience Building a Portfolio Website",
      date: "September 16, 2025",
      author: "Shreya Singh",
      content:
        "Building my portfolio in React taught me about modular components, routing, and controlled forms. I learned how to design responsive layouts and implement filters for projects, making the site both functional and professional."
    },
    {
      title: "Future Plans for My Website",
      date: "September 17, 2025",
      author: "Shreya Singh",
      content:
        "I plan to add APIs for live GitHub repositories, a dark mode feature, and expand the blog into a dynamic system. These upgrades will keep my site more interactive and modern."
    },
    {
      title: "Understanding React Hooks",
      date: "September 18, 2025",
      author: "Shreya Singh",
      content:
        "React Hooks like useState and useEffect make functional components powerful. They simplify state management, handle side effects, and make code cleaner compared to older class-based components."
    },
    {
      title: "Why Web Development is Exciting",
      date: "September 19, 2025",
      author: "Shreya Singh",
      content:
        "Web development combines creativity and problem-solving. With tools like React, Node.js, and APIs, developers can turn ideas into real solutions that reach people around the world."
    }
  ];

  return (
    <div className="blog-page">
      <h2>My Blog</h2>
      <div className="blog-grid">
        {posts.map((post, index) => (
          <div key={index} className="blog-card">
            <h3>{post.title}</h3>
            <p className="meta">
              {post.date} | By {post.author}
            </p>
            <p className="content">{post.content}</p>
            <button className="read-more">Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
