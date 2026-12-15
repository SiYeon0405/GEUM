export default function Icon({ name }) {
  return (
    <svg aria-hidden="true" className="icon">
      <use href={'#' + name} />
    </svg>
  );
}
