import React from 'react';

const Balance = ({ transactions }) => {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
  const expense = amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0);

  return (
    <div className="balance-container">
      <h3>Your Balance</h3>
      <h1>Rs{total}</h1>
      <div className="inc-exp-container">
        <div>
          <h4>Income ↑</h4>
          <p className="money plus">Rs{income}</p>
        </div>
        <div>
          <h4>Expense ↓</h4>
          <p className="money minus">Rs{Math.abs(expense)}</p>
        </div>
      </div>
    </div>
  );
};

export default Balance;
