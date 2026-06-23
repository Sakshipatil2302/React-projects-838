import React from "react";

const Task9 = ({ Bills }) => {

  return (
    <div>
      <h2>Shopping Bill Details</h2>

      <table border="2">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Discount</th>
            <th>Final Amount</th>
          </tr>
        </thead>

        <tbody>

          {Bills.map((item, index) => {

            const total =
              Number(item.Qty) * Number(item.Price);

            let discount = 0;

            if (total >= 10000) {
              discount = total * 0.10;
            }
            else if (total >= 5000) {
              discount = total * 0.05;
            }

            const finalAmount = total - discount;

            return (
              <tr key={index}>
                <td>{item.Pname}</td>
                <td>{item.Qty}</td>
                <td>{item.Price}</td>
                <td>{total}</td>
                <td>{discount}</td>
                <td>{finalAmount}</td>
              </tr>
            );
          })}

        </tbody>
      </table>
    </div>
  );
};

export default Task9;