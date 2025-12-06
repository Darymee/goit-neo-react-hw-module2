import PropTypes from 'prop-types';
import styles from './Options.module.css';

function Options({ options, onLeaveFeedback, totalFeedback, onReset }) {
  return (
    <ul className={styles.btnList}>
      {options.map(option => (
        <li key={option} className={styles.btnItem}>
          <button
            type="button"
            className={`${styles.btn} ${styles[option]}`}
            onClick={() => onLeaveFeedback(option)}
          >
            {option}
          </button>
        </li>
      ))}

      {totalFeedback > 0 && (
        <button type="button" className={`${styles.btn}`} onClick={onReset}>
          reset
        </button>
      )}
    </ul>
  );
}

Options.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  onLeaveFeedback: PropTypes.func.isRequired,
  totalFeedback: PropTypes.number.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Options;
