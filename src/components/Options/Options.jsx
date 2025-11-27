import PropTypes from "prop-types";

 function Options({ options, onLeaveFeedback, totalFeedback, onReset }) {
  return (
    <div className="btnRow">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`btn ${opt}`}
          onClick={() => onLeaveFeedback(opt)}
        >
          {opt}
        </button>
      ))}

      {totalFeedback > 0 && (
        <button type="button" className="btn reset" onClick={onReset}>
          reset
        </button>
      )}
    </div>
  );
}

Options.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  onLeaveFeedback: PropTypes.func.isRequired,
  totalFeedback: PropTypes.number.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Options