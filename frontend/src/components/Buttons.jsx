const Buttons = ({ addActive, onClickHandler, value, title }) => {
  return (
    <button
      onClick={onClickHandler}
      value={value}
      className={`btn ${addActive} btn-secondary mr-1`}
    >
      {title}
    </button>
  )
}

export default Buttons
