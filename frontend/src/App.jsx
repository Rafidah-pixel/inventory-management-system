import { useEffect, useState } from "react";
import axios from "axios";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null);

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/api/items");
    setItems(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>📦 Inventory Management</h1>

      <ItemForm
        reload={loadData}
        editItem={editItem}
        cancelEdit={() => setEditItem(null)}
      />

      <ItemList
        items={items}
        reload={loadData}
        onEdit={setEditItem}
      />
    </div>
  );
}

export default App;
