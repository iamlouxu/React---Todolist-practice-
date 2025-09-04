import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const [lists, setLists] = useState([]);

  const addList = (content) => {
    const value = content.trim();
    if (!value) return;
    setLists([...lists, { content, id: Math.random() }]);
    setText("");
  };

  const deleteList = (id) => {
    setLists(
      lists.filter((list) => {
        return list.id !== id;
      })
    );
  };
  return (
    <>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={() => addList(text)}>新增</button>

      {lists.map((list) => {
        return (
          <>
            <ul key={list.id}>
              <li>
                {list.content}
                <button onClick={() => deleteList(list.id)}>刪除</button>
              </li>
            </ul>
          </>
        );
      })}
    </>
  );
}

export default App;
