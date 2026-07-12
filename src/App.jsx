import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const mangaData = {
    title: "Nami Uraraka ni, Meoto Biyori",
    author: "Kazuma Koda",
    cover:
      "https://uploads.mangadex.org/covers/301ab80a-b198-4858-b778-9c52da836930/16fe8d67-965c-458b-88fe-960c4e6e81da.jpg",
    status: "Ongoing",
    rating: "Safe",
    tags: ["Historical", "Romance", "Slice of Life"],
    chapters: Array.from({ length: 24 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      pages: 25 + Math.floor(Math.random() * 15),
    })),
  };

  const toggleChapter = (id) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const handleDownload = () => {
    if (selectedChapters.length === 0) return;
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2000);
  };

  const handleApkDownload = (e) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = "/mangaties.apk";
    link.download = "mangaties.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app">
      <div className="container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-brand">
            <span className="brand-icon">📚</span>
            <span className="brand-name">
              Manga<span>Ties</span>
            </span>
          </div>
          <div className="nav-links">
            <a href="#" className="nav-link">
              About
            </a>
            <a href="#" className="nav-link">
              Contact us
            </a>
            <a href="#" className="nav-link active" onClick={handleApkDownload}>
              Download
            </a>
          </div>
          <div className="nav-actions">
            <button className="icon-btn">
              <i className="fas fa-search"></i>
            </button>
            <button className="icon-btn">
              <i className="fas fa-user"></i>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <div className="open-source-chip">
              <i className="fas fa-code-branch"></i>
              Open Source
            </div>
            <h1 className="hero-title">
              Download Manga
              <br />
              <span className="gradient-text">For Free</span>
            </h1>
            <p className="hero-subtitle">
              This project is completely open source. Download, read, and enjoy
              manga without any restrictions. Contribute to the project on
              GitHub.
            </p>
            <div className="hero-badges">
              <span className="badge">
                <i className="fab fa-github"></i> 2.4k Stars
              </span>
              <span className="badge">
                <i className="fas fa-code"></i> Open Source
              </span>
              <span className="badge">
                <i className="fas fa-users"></i> Community Driven
              </span>
            </div>
          </div>
        </div>

        {/* Manga Card */}
        <div className="manga-card">
          <div className="manga-row">
            <div className="manga-cover-wrapper">
              <img
                src={mangaData.cover}
                alt={mangaData.title}
                className="manga-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="140" height="196" viewBox="0 0 140 196"%3E%3Crect fill="%231a1a2e" width="140" height="196" rx="8"/%3E%3Ctext x="70" y="98" text-anchor="middle" fill="%238b5cf6" font-family="sans-serif" font-size="14"%3EManga%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="cover-badge">
                <i className="fas fa-download"></i>
                {mangaData.chapters.length} Chapters
              </div>
            </div>
            <div className="manga-info">
              <h2 className="manga-title">{mangaData.title}</h2>
              <p className="manga-author">
                <i className="fas fa-user-pen"></i> Kazuma Koda
              </p>
              <div className="manga-meta">
                <span className="meta-tag status">
                  <span className="status-dot"></span> {mangaData.status}
                </span>
                <span className="meta-tag">
                  <i className="fas fa-shield-alt"></i> {mangaData.rating}
                </span>
                {mangaData.tags.map((tag) => (
                  <span key={tag} className="meta-tag">
                    #{tag}
                  </span>
                ))}
              </div>
              <p className="manga-description">
                In spring, 20-year-old Natsumi receives a marriage proposal...
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="footer-icon">📚</span>
              <span className="footer-name">
                Manga<span>Ties</span>
              </span>
              <p className="footer-tagline">Open Source Manga Downloader</p>
            </div>
            <div className="footer-links">
              <a href="#">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="#">
                <i className="fas fa-heart"></i> Sponsor
              </a>
              <a href="#">
                <i className="fas fa-shield-alt"></i> Privacy
              </a>
              <a href="#">
                <i className="fas fa-envelope"></i> Contact
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              <i className="fas fa-code"></i> Open Source • MIT License •
              <a href="#" className="footer-github-link">
                <i className="fab fa-github"></i> Contribute on GitHub
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
