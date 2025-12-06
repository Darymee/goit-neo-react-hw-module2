import PropTypes from 'prop-types';
import styles from './Description.module.css';

function Description({ title, text }) {
  return (
    <div className={styles.info}>
      <h1 className={styles.infoTitle}>{title}</h1>
      <p className={styles.infoDescription}>{text}</p>
    </div>
  );
}

export default Description;

Description.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};
