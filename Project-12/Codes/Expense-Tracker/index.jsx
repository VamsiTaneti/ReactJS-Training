import React,{useState} from 'react';
import './styles.css';

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleAddExpense = (e) => {
    e.preventDefault(); 
    if (!title || !amount) return;
    const newExpense = {
      id: Date.now(), 
      title: title,
      amount: Number(amount) 
    };
    setExpenses([...expenses, newExpense]);
    setTitle('');
    setAmount('');
  };

  const handleDelete = (id) => {
    const updatedList = expenses.filter((item) => item.id !== id);
    setExpenses(updatedList);
  };

  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="tracker-container">
      <h2>Expense Tracker</h2>
      <div className="total-box">
        Total Spent: <span>₹{totalAmount}</span>
      </div>
      <form className="expense-form" onSubmit={handleAddExpense}>
        <input
          type="text"
          placeholder="Expense name (e.g., Coffee)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>
      <ul className="expense-list">
        {expenses.map((item) => (
          <li key={item.id} className="expense-item">
            <span>{item.title}</span>
            <div>
              <strong>₹{item.amount}</strong>
              <button
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
