import './Button.css';

function Button({ children, variant = 'primary', href, onClick }) {
  const className = `btn btn--${variant}`;

  if (href) {
    return <a className={className} href={href} onClick={onClick}>{children}</a>;
  }

  return <button className={className} type="button" onClick={onClick}>{children}</button>;
}

export default Button;
