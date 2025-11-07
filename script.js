function aTrQ(cor){
document.getElementById('quiz-screen').classList.remove('show');G.isEventActive=false;
if(cor){
G.know++;
let msg = `せいかい！<br/>きゅうめいの ちしきが ふかまった！<br/>(${G.know}/3)`;

// === アイテム獲得ロジックの追加 (最初の正解時のみ) ===
if (G.know === 1) { 
    // SI（ショップアイテム）リストから必要なアイテムを検索し、G.invに追加
    const itemsToGive = ['やくそう', 'こうきゅうやく', 'ちからのゆびわ']
        .map(name => SI.find(i => i.n === name))
        .filter(Boolean); // 見つからない場合は除外

    if (itemsToGive.length > 0) {
        itemsToGive.forEach(item => G.inv.push(item));
        msg += `<br/><br/>🎉 くんれんの おかげで<br/>**やくそう**、**こうきゅうやく**、**ちからのゆびわ**を てにいれた！`;
    }
}
// ===============================================

sMsg(msg);
}
else sMsg('ふせいかい...<br/>もういちど ちょうせんしよう');
}