// import { useState } from "react";
import { formatWon, maskAccountNo } from "../data/mockData"

export default function AccountCard({account, showFullNo}) {
    if (!account) return null;

    // const [showFullNo, setShowFullNo] = useState(false);
     //     ↑현재 값      ↑바꾸는 함수



    return (
        <>
        <h3>{account.ownerName} ({account.accountType})</h3>
    
        {/* <p>계좌번호 : {account.accountNo}</p> */}
        <p>
            계좌번호 : {showFullNo ? account.accountNo : maskAccountNo(account.accountNo)}
        </p>
        {/* <button onClick={() => setShowFullNo(!showFullNo)}>
            {showFullNo ? "계좌번호 숨기기" : "계좌번호 보이기"}
        </button> */}

        <p>잔액 : {formatWon(account.balance)}</p>
        <p>상태 : {account.status}</p>
        </>
    )
}
