import { useEffect, useRef, useState } from "react";

function SearchBox() {
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  renderCount.current += 1;

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Search Box</h2>

      <input
        ref={inputRef}
        id="search-input"
        name="search-box"
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>You typed: {text}</p>
      <p>Render count: {renderCount.current}</p>
    </div>
  );
}

export default SearchBox;