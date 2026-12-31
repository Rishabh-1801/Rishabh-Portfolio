import { useEffect, useState } from "react";
import "./styles/Learning.css";

/* ── Types ── */
interface Skill {
  id: number;
  name: string;
  level: "beginner" | "intermediate" | "advanced";
  progress: number;
}

interface Post {
  id: number;
  title: string;
  summary: string;
  tags_list: string[];
  created_at: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
  skills: Skill[];
  posts: Post[];
}

/* ── Helpers ── */
const API_URL = "https://portfolio-backend-yq4h.onrender.com/api/learning/";

const fallbackCategories: Category[] = [
  {
    id: 1,
    name: "Data Analytics",
    icon: "📊",
    description:
      "Exploring data, building dashboards and deriving insights using Excel and Power BI.",
    color: "#c2a4ff",
    skills: [
      { id: 1, name: "Microsoft Excel", level: "intermediate", progress: 70 },
      { id: 2, name: "Power BI", level: "intermediate", progress: 60 },
      { id: 3, name: "Dashboard Design", level: "intermediate", progress: 65 },
      { id: 4, name: "Data Cleaning", level: "beginner", progress: 50 },
      { id: 5, name: "DAX Formulas", level: "beginner", progress: 40 },
    ],
    posts: [
      {
        id: 1,
        title: "Building My First Excel Dashboard",
        summary:
          "Created a fully interactive sales dashboard in Excel using Pivot Tables, Slicers and conditional formatting.",
        tags_list: ["Excel", "Dashboard", "Pivot Tables"],
        created_at: "2026-06-05T08:57:33.503220Z",
      },
      {
        id: 2,
        title: "Power BI – Dashboard",
        summary:
          "Connected live data sources, designed a KPI dashboard with cards, bar charts and slicers in Power BI Desktop.",
        tags_list: ["Power BI", "Dashboard", "KPI", "DAX"],
        created_at: "2026-06-05T08:57:33.507853Z",
      },
    ],
  },
];

const levelLabel: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const Learning = () => {
  const [categories, setCategories] = useState<Category[]>(fallbackCategories);
  const [active, setActive] = useState<number | null>(fallbackCategories[0].id);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    fetch(API_URL, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("API error");
        return r.json();
      })
      .then((data: Category[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
          setActive((prev) =>
            data.some((c) => c.id === prev) ? prev : data[0].id
          );
        }
      })
      .catch(() => {
        // Keep showing fallback data when backend is unavailable or slow
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const current = categories.find((c) => c.id === active) ?? null;

  return (
    <div className="learning-section" id="learning">
      <div className="learning-container section-container">
        {/* ── Header ── */}
        <div className="learning-header">
          <h2>
            What I'm <span>Learning</span>
          </h2>
          <p className="learning-subtitle">
            Skills I'm actively building — from zero to production-ready.
          </p>
        </div>

        {categories.length === 0 && (
          <div className="learning-state">
            <p>No learning items yet — add some from the Django admin!</p>
          </div>
        )}

        {categories.length > 0 && (
          <div className="learning-body">
            {/* ── Tab row ── */}
            <div className="learning-tabs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`learning-tab ${active === cat.id ? "active" : ""}`}
                  style={
                    active === cat.id
                      ? ({ "--tab-color": cat.color } as React.CSSProperties)
                      : {}
                  }
                  onClick={() => setActive(cat.id)}
                >
                  <span className="learning-tab-icon">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            {/* ── Content panel ── */}
            {current && (
              <div
                className="learning-panel"
                style={{ "--panel-color": current.color } as React.CSSProperties}
                key={current.id}
              >
                {/* Left: Skills */}
                <div className="learning-skills-col">
                  <h3 className="learning-col-title">Skills & Progress</h3>
                  <p className="learning-cat-desc">{current.description}</p>
                  <div className="learning-skills">
                    {current.skills.map((skill) => (
                      <div className="learning-skill" key={skill.id}>
                        <div className="learning-skill-header">
                          <span className="learning-skill-name">{skill.name}</span>
                          <span className="learning-skill-level">
                            {levelLabel[skill.level]}
                          </span>
                        </div>
                        <div className="learning-bar-track">
                          <div
                            className="learning-bar-fill"
                            style={{ width: `${skill.progress}%` }}
                          />
                        </div>
                        <span className="learning-skill-pct">{skill.progress}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="learning-divider" />

                {/* Right: Posts */}
                <div className="learning-posts-col">
                  <h3 className="learning-col-title">Learning Notes</h3>
                  {current.posts.length === 0 ? (
                    <p className="learning-no-posts">No notes yet.</p>
                  ) : (
                    <div className="learning-posts">
                      {current.posts.map((post) => (
                        <div className="learning-post" key={post.id}>
                          <div className="learning-post-top">
                            <span className="learning-post-date">
                              {new Date(post.created_at).toLocaleDateString(
                                "en-IN",
                                { day: "2-digit", month: "short", year: "numeric" }
                              )}
                            </span>
                          </div>
                          <h4 className="learning-post-title">{post.title}</h4>
                          <p className="learning-post-summary">{post.summary}</p>
                          <div className="learning-tags">
                            {post.tags_list.map((tag) => (
                              <span className="learning-tag" key={tag}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Learning;
