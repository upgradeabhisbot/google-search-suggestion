import './index.css'

const SuggestionItem = props => {
  const {eachSuggestion, onSuggestionClick} = props
  const {id, suggestion} = eachSuggestion

  return (
    <li
      className="suggestion-item"
      onClick={() => onSuggestionClick(suggestion)}
    >
      <p className="suggestion-item-text" id={id}>
        {suggestion}
      </p>
      <button
        type="button"
        className="arrow-button"
        onClick={() => onSuggestionClick(suggestion)}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow-icon"
        />
      </button>
    </li>
  )
}
export default SuggestionItem
