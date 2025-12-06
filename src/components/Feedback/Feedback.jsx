import PropTypes from 'prop-types';
import styles from './Feedback.module.css';

function Feedback({ good, neutral, bad, total, positive }) {
  return (
    <ul className={styles.feedback}>
      <li className={styles.feedbackItem}>
        <p className={styles.text}>Good</p>
        <span className={styles.value}>{good}</span>
      </li>
      <li className={styles.feedbackItem}>
        <p className={styles.text}>Neutral</p>
        <span className={styles.value}>{neutral}</span>
      </li>
      <li className={styles.feedbackItem}>
        <p className={styles.text}>Bad</p>
        <span className={styles.value}>{bad}</span>
      </li>
      <li className={styles.feedbackItem}>
        <p className={styles.text}>Total</p>
        <span className={styles.value}>{total}</span>
      </li>
      <li className={styles.feedbackItem}>
        <p className={styles.text}>Positive</p>
        <span className={styles.value}>{positive}%</span>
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

export default Feedback;
