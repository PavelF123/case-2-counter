* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(120deg, #2b5876, #4e4376);
}

.card {
  background-color: #ffffff;
  padding: 30px 35px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  text-align: center;
  width: 340px;
}

.card h1 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #222222;
}

.display {
  width: 140px;
  height: 80px;
  margin: 0 auto 20px auto;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 38px;
  font-weight: bold;
  color: #111111;
  background-color: #f44336;
  border-radius: 8px;
  border: 1px solid #cccccc;
}

.buttons {
  display: flex;
  gap: 14px;
  justify-content: center;
  margin-bottom: 18px;
}

.btn {
  flex: 1;
  padding: 10px 16px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  background: linear-gradient(90deg, #1d70b8, #3b9ae1);
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  opacity: 0.9;
}

.btn:disabled {
  background: linear-gradient(90deg, #999999, #bbbbbb);
  cursor: not-allowed;
}

.notice {
  min-height: 40px;
  padding: 8px 10px;
  border: 1px solid #dddddd;
  border-radius: 6px;
  background-color: #f9f9f9;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: bold;
  color: #c62828;
}
