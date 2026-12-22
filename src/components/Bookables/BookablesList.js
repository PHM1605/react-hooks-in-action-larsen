import data from "../../static.json";

const { bookables } = data;

export default function BookablesList() {
  const group = "Rooms";
  const bookablesInGroup = bookables.filter(b => b.group===group)
  
  // It will be assigned new value when clicked
  let bookableIndex = 1;
  
  function changeBookable(selectedIndex) {
    bookableIndex = selectedIndex;
    console.log(selectedIndex);
  }
  
  return (
    <ul className="bookables items-list-nav">
      {bookablesInGroup.map((b, i) => (
        <li key={b.id} className={i===bookableIndex ? "selected" : null}>
          <button className="btn"
            onClick={()=>changeBookable(i)}>
            {b.title}
          </button>
        </li>
      ))}
    </ul>  
  )
}
