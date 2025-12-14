import axios from "axios";

function ItemList({ items, reload, onEdit }) {
  const handleDelete = async (itemCode) => {
    if (confirm("Delete this item?")) {
      await axios.delete(
        "http://localhost:5000/api/items/" + itemCode
      );
      reload();
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.item_code}>
            <td>{item.item_code}</td>
            <td>{item.item_name}</td>
            <td>{item.stock}</td>
            <td>{item.price}</td>
            <td>
              <button onClick={() => onEdit(item)}>Edit</button>
              <button onClick={() => handleDelete(item.item_code)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemList;
