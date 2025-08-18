import React, { useState } from "react";
import "./homepage.css";

interface FilterState {
  filter1: string[];
  filter2: string[];
  filter3: string[];
}

const Homepage: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    filter1: [],
    filter2: [],
    filter3: [],
  });

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleFilterChange = (
    filterGroup: keyof FilterState,
    value: string,
    checked: boolean
  ) => {
    setFilters((prev) => ({
      ...prev,
      [filterGroup]: checked
        ? [...prev[filterGroup], value]
        : prev[filterGroup].filter((item: string) => item !== value),
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      filter1: [],
      filter2: [],
      filter3: [],
    });
  };

  const applyFilters = () => {
    console.log("Applied filters:", filters);
    // Here you would implement your filter logic
    closeSidebar();
  };

  return (
    <div className="homepage-container">
      {!isSidebarOpen && (
        <div className="burger-menu">
          <button
            className="burger-button"
            onClick={toggleSidebar}
            aria-label="Toggle filters"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 12h18M3 6h18M3 18h18"
                stroke="#667eea"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      />

      {/* Filter Sidebar */}
      <div className={`filter-sidebar ${isSidebarOpen ? "open" : ""}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <h3 className="sidebar-title">Filters</h3>
          <button
            className="close-sidebar"
            onClick={closeSidebar}
            aria-label="Close filters"
          >
            ×
          </button>
        </div>

        {/* Filter Content */}
        <div className="filter-content">
          {/* Filter Group 1 */}
          <div className="filter-group">
            <h4 className="filter-title">🏷️ Filter 1 - Categories</h4>
            <div className="filter-options">
              {["Option A", "Option B", "Option C", "Option D"].map(
                (option) => (
                  <div key={option} className="filter-option">
                    <input
                      type="checkbox"
                      id={`filter1-${option}`}
                      checked={filters.filter1.includes(option)}
                      onChange={(e) =>
                        handleFilterChange("filter1", option, e.target.checked)
                      }
                    />
                    <label htmlFor={`filter1-${option}`}>{option}</label>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Filter Group 2 */}
          <div className="filter-group">
            <h4 className="filter-title">💰 Filter 2 - Price Range</h4>
            <div className="filter-options">
              {["$0 - $50", "$50 - $100", "$100 - $200", "$200+"].map(
                (range) => (
                  <div key={range} className="filter-option">
                    <input
                      type="checkbox"
                      id={`filter2-${range}`}
                      checked={filters.filter2.includes(range)}
                      onChange={(e) =>
                        handleFilterChange("filter2", range, e.target.checked)
                      }
                    />
                    <label htmlFor={`filter2-${range}`}>{range}</label>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Filter Group 3 */}
          <div className="filter-group">
            <h4 className="filter-title">📅 Filter 3 - Date Range</h4>
            <div className="filter-options">
              {[
                "Last 7 days",
                "Last 30 days",
                "Last 3 months",
                "Last year",
              ].map((period) => (
                <div key={period} className="filter-option">
                  <input
                    type="checkbox"
                    id={`filter3-${period}`}
                    checked={filters.filter3.includes(period)}
                    onChange={(e) =>
                      handleFilterChange("filter3", period, e.target.checked)
                    }
                  />
                  <label htmlFor={`filter3-${period}`}>{period}</label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Actions */}
        <div className="filter-actions">
          <button
            className="filter-button clear-filters"
            onClick={clearAllFilters}
          >
            Clear All
          </button>
          <button
            className="filter-button apply-filters"
            onClick={applyFilters}
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1 className="content-title">Welcome to TerraFinn</h1>
        <p className="content-description">
          Discover amazing features and explore our platform. Use the filter
          menu to customize your experience and find exactly what you're looking
          for.
        </p>
      </div>
    </div>
  );
};

export default Homepage;
