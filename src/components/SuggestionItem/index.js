// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {suggestionList, onClickArrowButton} = props
  const {suggestion} = suggestionList

  const clickArrow = () => {
    onClickArrowButton(suggestion)
  }

  return (
    <li className="list-type">
      <div className="list">
        <p>{suggestion}</p>
        <button type="button" className="button" onClick={clickArrow}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
            alt="arrow"
            className="arrow-button"
          />
        </button>
      </div>
    </li>
  )
}

export default SuggestionItem
