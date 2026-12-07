import './Button.css';

const Button = ({ text, type = 'DEFAULT', onClick }) => (
  <button type="button" className={`Button ${type}`} onClick={onClick}>{text}</button>
);

export default Button;
