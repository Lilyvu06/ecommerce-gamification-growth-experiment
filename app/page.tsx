"use client";

import { useState } from "react";

const rewards = ["9 折券", "免運券", "95 折券"];

export default function Home() {
  const [variant, setVariant] = useState<"A" | "B">("A");
  const [checkedIn, setCheckedIn] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [prize, setPrize] = useState<string | null>(null);
  const metrics = variant === "A"
    ? [{ label: "參與人數", value: "1,248", delta: "+12%" }, { label: "完成率", value: "68%", delta: "+8%" }, { label: "券使用率", value: "24%", delta: "+5%" }]
    : [{ label: "參與人數", value: "1,091", delta: "+4%" }, { label: "完成率", value: "61%", delta: "+2%" }, { label: "券使用率", value: "20%", delta: "+1%" }];

  function switchVariant(next: "A" | "B") { setVariant(next); setCheckedIn(false); setPicked(null); setPrize(null); }
  function checkIn() { setCheckedIn(true); if (variant === "B") setPrize("9 折券"); }
  function pickCard(card: number) { setPicked(card); setPrize(rewards[Math.floor(Math.random() * rewards.length)]); }

  return (
    <main>
      <nav><span className="brand">SPARK LAB</span><div className="variant-switch" aria-label="實驗版本切換"><button className={variant === "A" ? "selected" : ""} onClick={() => switchVariant("A")}>A 隨機獎勵</button><button className={variant === "B" ? "selected" : ""} onClick={() => switchVariant("B")}>B 固定獎勵</button></div></nav>

      <section className="hero">
        <div className="eyebrow">7 DAY SHOPPING CHALLENGE · VERSION {variant}</div>
        <h1>今天簽到，<br /><em>解鎖你的好運。</em></h1>
        <p>一個用來測試「隨機獎勵是否能提升活動參與」的電商行銷實驗原型。</p>
      </section>

      <section className="experience">
        <div className="checkin-card">
          <div className="card-copy"><span className="day-label">STEP 01 · CHECK IN</span><h2>{checkedIn ? "簽到完成！" : "今日任務"}</h2><p>{checkedIn ? (variant === "A" ? "你已獲得 1 次幸運翻牌機會" : "9 折券已放入你的帳戶") : (variant === "A" ? "完成每日簽到，取得一次翻牌機會" : "完成每日簽到，直接領取 9 折券")}</p></div>
          <button className="primary" onClick={checkIn} disabled={checkedIn}>{checkedIn ? (variant === "A" ? "已完成 ✓" : "已領取 9 折券 ✓") : (variant === "A" ? "立即簽到" : "簽到並領券")}</button>
        </div>

        <div className={checkedIn ? "reward-zone ready" : "reward-zone"}>
          {variant === "A" ? <>
            <div className="section-head"><div><span className="day-label dark">STEP 02 · PICK A CARD</span><h2>{picked === null ? "選一張幸運卡" : `恭喜獲得 ${prize}`}</h2></div><span className="hint">獎勵隨機揭曉</span></div>
            <div className="cards">{[0, 1, 2].map((card) => <button aria-label={`翻開第 ${card + 1} 張卡`} className={picked === card ? "lucky-card revealed" : "lucky-card"} disabled={!checkedIn || picked !== null} onClick={() => pickCard(card)} key={card}><span className="card-mark">✦</span><span className="card-result">{picked === card ? prize : "LUCKY"}</span></button>)}</div>
          </> : <div className="direct-reward"><span className="day-label dark">DIRECT REWARD</span><div className={checkedIn ? "coupon claimed" : "coupon"}><small>SHOPPING COUPON</small><strong>{checkedIn ? "9 折券" : "等待簽到"}</strong><span>{checkedIn ? "已自動存入帳戶" : "簽到後直接領取，不需抽卡"}</span></div></div>}
        </div>
      </section>

      <section className="dashboard">
        <div className="dashboard-title"><div><span className="eyebrow">EXPERIMENT SNAPSHOT</span><h2>模擬成效</h2></div><p>假設數據 · 近 7 日 · 版本 {variant}</p></div>
        <div className="metrics">{metrics.map((metric) => <article key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.delta} vs. 基準</small></article>)}</div>
        <div className="insight"><span>初步洞察</span><p>{variant === "A" ? "隨機獎勵的參與與完成表現較佳，值得擴大流量繼續驗證。" : "固定獎勵較容易理解，但互動吸引力與完成率略低。"}</p></div>
      </section>

      <footer><span>行銷成長實驗原型 · 模擬數據</span><span>Prototype 2026</span></footer>
    </main>
  );
}
