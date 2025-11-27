import PropTypes from "prop-types";

function Description({ title, text }) {
  return (
    <header className="hero">
      <h1 className="h1">{title}</h1>
      <p className="muted">{text}</p>
    </header>
  );
}

export default Description

Description.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};



