import './App.css';
import { accounts, formatWon } from './data/mockData.js';
import { useState, useEffect } from 'react';  
import AccountCard from './component/AccountCard.jsx';

// 💡 1. Clock 컴포넌트는 App 함수 바깥에 독립적으로 정의합니다!
function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {time.toLocaleTimeString("ko-KR")}
    </div>
  );
}

// 💡 2. 메인 App 컴포넌트
function App() {
  // 전체 계좌 번호 보기/숨기기 상태
  const [showFullNo, setShowFullNo] = useState(false);

  // 총 자산 계산 (reduce 활용)
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <> 
      <h1>우리WON뱅킹</h1>
      <p>총 자산 : {formatWon(totalBalance)}</p>

      {/* 전체 계좌번호 토글 버튼 */}
      <button onClick={() => setShowFullNo(!showFullNo)}>
        {showFullNo ? "계좌번호 숨기기" : "계좌번호 보이기"}
      </button>

      <div className="card">
        {/* 💡 3. showFullNo 상태를 각 AccountCard에 전달(props)해야 작동합니다! */}
        {accounts.map((account) => (
          <AccountCard 
            key={account.accountId || account.id} 
            account={account} 
            showFullNo={showFullNo} 
          />
        ))}
      </div> 

      <div>
        <h1>현재 시간</h1>
        <Clock />
      </div>
    </>
  );
}

export default App;