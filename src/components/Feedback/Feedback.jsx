import PropTypes from "prop-types";

 function Feedback({ good, neutral, bad, total, positive }) {
  return (
    <ul className="stats">
      <li>
        <span className="label">Good</span>
        <span className="value">{good}</span>
      </li>
      <li>
        <span className="label">Neutral</span>
        <span className="value">{neutral}</span>
      </li>
      <li>
        <span className="label">Bad</span>
        <span className="value">{bad}</span>
      </li>
      <li className="divider" />
      <li>
        <span className="label">Total</span>
        <span className="value">{total}</span>
      </li>
      <li>
        <span className="label">Positive</span>
        <span className="value">{positive}%</span>
      </li>
    </ul>
  );
}

Feedback.propTypes = {
  good: PropTypes.number.isRequired,
  neutral: PropTypes.number.isRequired,
  bad: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  positive: PropTypes.number.isRequired,
};


export default Feedback