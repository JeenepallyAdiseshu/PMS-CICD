const ProductList = ({ products }) => {
  return (
    <table border="1" style={{ width: "100%", marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Product Code</th>
          <th>Name</th>
          <th>Description</th>
          <th>Price</th>
          <th>Quantity</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.productCode}>
            <td>{p.productCode}</td>
            <td>{p.name}</td>
            <td>{p.description}</td>
            <td>{p.price}</td>
            <td>{p.quantity}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductList;
