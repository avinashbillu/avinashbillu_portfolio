import { SiLeetcode } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import "./styles/CodingAchievements.css";
import {
  LEETCODE_PROFILE_URL,
  LEETCODE_SOLVED_COUNT,
} from "../data/socialConfig";

const CodingAchievements = () => {
  return (
    <div className="coding-section" id="coding">
      <div className="coding-content">
        <h2>Coding Achievements</h2>

        <a
          className="leetcode-card"
          href={LEETCODE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="disable"
          aria-label="Open LeetCode profile in a new tab"
        >
          <span className="leetcode-logo" aria-hidden="true">
            <SiLeetcode />
          </span>

          <span className="leetcode-info">
            <span className="leetcode-name">LeetCode</span>
            <span className="leetcode-subtitle">Data Structures &amp; Algorithms</span>
            <span className="leetcode-achievement">
              <strong>{LEETCODE_SOLVED_COUNT}</strong> Problems Solved
            </span>
          </span>

          <span className="leetcode-cta">
            View Profile <FiExternalLink aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
};

export default CodingAchievements;
