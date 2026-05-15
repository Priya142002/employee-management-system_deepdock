import { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';

/**
 * SearchBar Component
 * Reusable search bar with filter functionality
 * @param {Function} onSearch - Callback when search is performed
 * @param {String} placeholder - Placeholder text
 */
function SearchBar({ onSearch, placeholder = 'Search employees...' }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <Form onSubmit={handleSearch}>
      <InputGroup>
        <InputGroup.Text>
          <i className="bi bi-search"></i>
        </InputGroup.Text>
        <Form.Control
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <Button variant="outline-secondary" onClick={handleClear}>
            <i className="bi bi-x-lg"></i>
          </Button>
        )}
        <Button variant="primary" type="submit">
          Search
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;
