import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import ProfileCard from "./components/ProfileCard";
import SearchBox from "./components/SearchBox";

function App() {
  return (
    <div style={{ padding: "25px" }}>
      <h1>React Hooks Assignment</h1>
      <Counter />
      <TodoList />
      <ProfileCard />
      <SearchBox />
    </div>
  );
}

export default App;


