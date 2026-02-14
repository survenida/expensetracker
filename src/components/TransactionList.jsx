import React from 'react';

const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <div>
      <h3>Transaction History</h3>
      <ul className="list">
        {transactions.map(t => (
          <li key={t.id} className={t.amount > 0 ? 'plus' : 'minus'}>
            <span>{t.text}</span>
            <span>
              Rs{t.amount} 
              <button className="delete-btn" onClick={() => deleteTransaction(t.id)}>🗑️</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
