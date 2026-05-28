const readline = require('readline-sync');

// دالة حساب المجموع
function calculerTotal(articles) {
    return articles.reduce((acc, art) => acc + (art.prixHT * art.quantite), 0);
}

// دالة عرض الفاتورة
function genererFacture(articles, tva, remise) {
    let totalHT = calculerTotal(articles);
    let montantRemise = totalHT * (remise / 100);
    let totalApresRemise = totalHT - montantRemise;
    let montantTVA = totalApresRemise * (tva / 100);
    let totalTTC = totalApresRemise + montantTVA;

    console.log('\n===== فاتورة =====');
    articles.forEach(art => {
        console.log(`${art.nom} x${art.quantite} : ${(art.prixHT * art.quantite).toFixed(2)} DH`);
    });
    console.log('-------------------');
    console.log(`المجموع بلا ضريبة : ${totalHT.toFixed(2)} DH`);
    console.log(`تخفيض (${remise}%) : -${montantRemise.toFixed(2)} DH`);
    console.log(`الضريبة (${tva}%) : ${montantTVA.toFixed(2)} DH`);
    console.log('-------------------');
    console.log(`المجموع النهائي (TTC) : ${totalTTC.toFixed(2)} DH`);
    console.log('===================\n');
}


let articlesSaisis = [];
for (let i = 1; i <= 3; i++) {
    console.log(`أدخل معلومات المادة رقم ${i}:`);
    let nom = readline.question('الاسم: ');
    let prixHT = readline.questionFloat('الثمن بلا ضريبة: ');
    let quantite = readline.questionInt('الكمية: ');
    
    articlesSaisis.push({ nom, prixHT, quantite });
}

// عرض الفاتورة في الأخير (مثلا بـ 20% ضريبة و 10% تخفيض)
genererFacture(articlesSaisis, 20, 10);