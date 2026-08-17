// Write your code here
import {Component} from 'react'

import SuggestionItem from '../SuggestionItem'

import './index.css'

class GoogleSuggestions extends Component {
  state = {searchInput: ''}

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickArrowButton = value => {
    this.setState({searchInput: value})
  }

  render() {
    const {suggestionsList} = this.props
    const {searchInput} = this.state

    const filteredSearchResults =
      searchInput === ''
        ? suggestionsList
        : suggestionsList.filter(eachSuggestion =>
            eachSuggestion.suggestion
              .toLowerCase()
              .includes(searchInput.toLowerCase()),
          )

    return (
      <div className="bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          className="google-logo"
        />
        <div className="search-field-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
            alt="search icon"
            className="search-icon"
          />
          <input
            type="search"
            placeholder="Search"
            className="search-input"
            value={searchInput}
            onChange={this.onSearchInput}
          />
        </div>
        <div>
          <ul>
            {filteredSearchResults.map(eachSuggestion => (
              <SuggestionItem
                suggestionList={eachSuggestion}
                key={eachSuggestion.id}
                onClickArrowButton={this.onClickArrowButton}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
