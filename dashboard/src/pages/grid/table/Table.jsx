import React from "react";
import "./table.css";

const Table = () => {
  const tableData = [
    { id: 1, amount: 100, gst: 18, totalBill: 118, quantity: 1, sgst: 9, cgst: 9 },
    { id: 2, amount: 200, gst: 36, totalBill: 236, quantity: 2, sgst: 18, cgst: 18 },
    { id: 3, amount: 150, gst: 27, totalBill: 177, quantity: 1, sgst: 13.5, cgst: 13.5 },
    { id: 4, amount: 300, gst: 54, totalBill: 354, quantity: 3, sgst: 27, cgst: 27 },
    { id: 5, amount: 250, gst: 45, totalBill: 295, quantity: 2, sgst: 22.5, cgst: 22.5 },
    { id: 6, amount: 400, gst: 72, totalBill: 472, quantity: 4, sgst: 36, cgst: 36 },
  ];

  return (
    <div id="table-container">
      <h2>Data Table</h2>
      <div id="table-wrapper">
        <div id="table-scroll">
          <table id="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>GST</th>
                <th>Total Bill</th>
                <th>Quantity</th>
                <th>SGST</th>
                <th>CGST</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.amount}</td>
                  <td>{row.gst}</td>
                  <td>{row.totalBill}</td>
                  <td>{row.quantity}</td>
                  <td>{row.sgst}</td>
                  <td>{row.cgst}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Table;
