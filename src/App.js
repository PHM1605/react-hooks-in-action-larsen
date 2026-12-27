import { useState, useMemo } from "react";
import {getAnagrams, getDistinct} from "./anagram";
import "./styles.css";

export default function App() {
  const [sourceText, setSourceText] = useState("ball");
  const [useDistinct, setUseDistinct]= useState(false); // Distinct means "ball" and "ball" (2 last chars swapped) count the same
  const [showAnagrams, setShowAnagrams] = useState(false);
  
  const anagrams = useMemo(
    () => getAnagrams(sourceText),
    [sourceText]
  );
  const distinct = useMemo(
    () => getDistinct(anagrams),
    [anagrams]
  );
  
  return (
    <div className="App">
      <h1>Anagram</h1>
      <label htmlFor="txtPhrase">Enter some text...</label>
      <input type="text" 
        value={sourceText} 
        onChange={e => setSourceText(e.target.value.slice(0,10))} // cap the number of letters to 10 maximum
      /> 
      {/* Show Count of Anagrams */}
      <div className="count">
        {useDistinct ? (
          <p>There are {distinct.length} distinct anagrams.</p>
          ) : (
          <p>There are {anagrams.length} anagrams of "{sourceText}"</p> 
          )
        }
      </div>
      {/* To filter Distinct only or not */}
      <p>
        <label>
          <input type="checkbox" 
            checked={useDistinct}
            onClick={() => setUseDistinct(s => !s)}
          />
          Distinct
        </label>
      </p>
      {/* To set Show or not */}
      <p>
        <label>
          <input type="checkbox" 
            checked={showAnagrams}
            onChange={() => setShowAnagrams(s => !s)}
          />
          Show
        </label>
      </p>
      {/* List of Distinct anagrams */}
      {showAnagrams && (
        <p className="anagrams">
          {distinct.map(a => (
            <span key={a}>{a}</span>
          ))}
        </p>
      )}
    </div>
  )
}
