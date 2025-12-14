import { useEffect, useState } from "react";
import axios from "axios";

function ItemForm({ reload, editItem, cancelEdit }) {
  const [itemCode, setItemCode] = useState("");
  const [itemName, setItemName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (editItem) {
      setItemCode(editItem.item_code);
      setItemName(editItem.item_name);
      setStock(editItem.stock);
      setPrice(editItem.price);
    }
  }, [editItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editItem) {
      // UPDATE
      await axios.put(
        "http://localhost:5000/api/items/" + itemCode,
        { item_name: itemName, stock, price }
      );
    } else {
      // ADD
      await axios.post("http://localhost:5000/api/items", {
        item_code: itemCode,
        item_name: itemName,
        stock,
        price,
      });
    }

    setItemCode("");
    setItemName("");
    setStock("");
    setPrice("");

    reload();
    cancelEdit();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Code"
        value={itemCode}
        disabled={editItem}
        onChange={(e) => setItemCode(e.target.value)}
      />

      <input
        placeholder="Name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">
        {editItem ? "Update" : "Add"}
      </button>

      {editItem && (
        <button type="button" onClick={cancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default ItemForm;
