// ===============================
// CREDIT CARD PLANNER
// ===============================

const cards = [
{
    name: "HDFC",
    logo: "H",
    colorClass: "hdfc",
    statementDay: 13,
    dueDay: 2,
    dueType: "next"
},
{
    name: "Kotak",
    logo: "K",
    colorClass: "kotak",
    statementDay: 5,
    dueDay: 23,
    dueType: "same"
},
{
    name: "IDFC",
    logo: "I",
    colorClass: "idfc",
    statementDay: 24,
    dueDay: 9,
    dueType: "next"
}
];

// ===============================
// HELPERS
// ===============================

const today = new Date();

const monthNames = [
"Jan","Feb","Mar","Apr","May","Jun",
"Jul","Aug","Sep","Oct","Nov","Dec"
];

function formatDate(date){
    return `${date.getDate()} ${monthNames[date.getMonth()]}`;
}

function daysBetween(start,end){
    return Math.ceil(
        (end-start)/(1000*60*60*24)
    );
}

function getStatementDate(statementDay){

    const nowDay = today.getDate();

    let statementDate;

    if(nowDay <= statementDay){

        statementDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            statementDay
        );

    }else{

        statementDate = new Date(
            today.getFullYear(),
            today.getMonth()+1,
            statementDay
        );

    }

    return statementDate;
}

function getDueDate(statementDate,card){

    let dueDate;

    if(card.dueType === "same"){

        dueDate = new Date(
            statementDate.getFullYear(),
            statementDate.getMonth(),
            card.dueDay
        );

    }else{

        dueDate = new Date(
            statementDate.getFullYear(),
            statementDate.getMonth()+1,
            card.dueDay
        );

    }

    return dueDate;
}

function getBillCycle(statementDate){

    const start = new Date(statementDate);

    start.setMonth(start.getMonth()-1);

    start.setDate(statementDate.getDate()+1);

    return {
        start,
        end: statementDate
    };
}

// ===============================
// PROCESS CARDS
// ===============================

const processedCards = cards.map(card=>{

    const statementDate =
        getStatementDate(card.statementDay);

    const dueDate =
        getDueDate(statementDate,card);

    const cycle =
        getBillCycle(statementDate);

    const interestFreeDays =
        daysBetween(today,dueDate);

    return {

        ...card,

        statementDate,

        dueDate,

        cycle,

        interestFreeDays

    };

});

// sort highest first

processedCards.sort(
(a,b)=>
b.interestFreeDays-a.interestFreeDays
);

const bestCard = processedCards[0];

// ===============================
// DATE HEADER
// ===============================

document.getElementById("today").innerHTML =
today.toLocaleDateString(
undefined,
{
day:"numeric",
month:"long",
year:"numeric"
}
);

// ===============================
// BEST CARD
// ===============================

document.getElementById("bestCard").innerHTML =

`
<div class="badge">
🏆 BEST CARD TODAY
</div>

<div class="best-name">
${bestCard.name}
</div>

<div class="best-days">
${bestCard.interestFreeDays} days
</div>

<p>
Longest interest-free period available today
</p>

<div class="best-grid">

<div>
<h4>Bill Cycle</h4>
<p>
${formatDate(bestCard.cycle.start)}
-
${formatDate(bestCard.cycle.end)}
</p>
</div>

<div>
<h4>Statement</h4>
<p>
${formatDate(bestCard.statementDate)}
</p>
</div>

<div>
<h4>Due Date</h4>
<p>
${formatDate(bestCard.dueDate)}
</p>
</div>

</div>
`;

// ===============================
// ALL CARDS
// ===============================

let html = "";

const maxDays =
processedCards[0].interestFreeDays;

processedCards.forEach((card,index)=>{

const percent =
(card.interestFreeDays/maxDays)*100;

html +=

`
<div class="card">

<div class="card-top">

<div class="left">

<div class="logo ${card.colorClass}">
${card.logo}
</div>

<div>

<div class="name">
${index===0 ? "🥇" :
 index===1 ? "🥈" :
 "🥉"}
 ${card.name}
</div>

</div>

</div>

<div class="rank">

<span>
${card.interestFreeDays}
</span>

<small>
days
</small>

</div>

</div>

<div class="info">

<div>
<h5>Bill Cycle</h5>

<p>

${formatDate(card.cycle.start)}
-

${formatDate(card.cycle.end)}

</p>
</div>

<div>
<h5>Statement</h5>

<p>
${formatDate(card.statementDate)}
</p>
</div>

<div>
<h5>Due Date</h5>

<p>
${formatDate(card.dueDate)}
</p>
</div>

</div>

<div class="progress">

<span style="width:${percent}%">

</span>

</div>

</div>
`;

});

document.getElementById("cards").innerHTML =
html;