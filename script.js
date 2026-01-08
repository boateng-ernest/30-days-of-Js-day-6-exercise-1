// 30 days of js da6 6,exercise 1

// Q1
for(let a=0; a<=10; a++){
    console.log(a);
}

let b=0;
while(b<=10){
    console.log(b);
    b++;
}

let c=0;
do{
    console.log(c);
    c++;
}while(c<=10);

// Q2
for(let d=10; d>=0; d--){
    console.log(d);
}

let e=10;
while(e>=0){
    console.log(e);
    e--;
}

let f=10
do{
    console.log(f);
    f--
}while(f>=0)

// Q3
// 0-n using for loop
let n = 10
for (let g=0; g<=n; g++){
    console.log(g)
}

// Q4
let pattern = ''
for (let h=1; h<=7; h++){
    pattern += '#';
    console.log(pattern);
}

// Q5
for(let j=0; j<=10; j++){
    console.log(`${j} * ${j} = ${j*j}`)
}

// Q6
for(let k=0; k<=10; k++){
    console.log(`${k} ${k ** 2} ${k ** 3}`)
}

// Q7
for(let l=0; l<=100; l++){
    if(l % 2 === 0) console.log(l);
}

// Q8
for(let m=0; m<=100; m++){
    if(m % 2 !== 0) console.log(m);
}

// // Q9
// for(let n=0; n<=100; n++){
//     console.log(n);
// }

// Q10
let sum=0;
for(let p=0; p<=100; p++){
    sum = sum + p;
}
console.log(sum);

// Q11
let sumeven = 0;
let sumodd = 0;

for (let q = 0; q<=100; q++){
    if (q % 2 === 0){
        sumeven += q;
    }
    else{
        sumodd += q;
    }
}
console.log('sum of even numbers:',sumeven);
console.log('sum of odd numbers:', sumodd);

// Q12
let sumofeven = 0;
let sumofodd = 0;
 
for (let q = 0; q<=100; q++){
    if (q % 2 === 0){
        sumofeven += q;
    }
    else{
        sumofodd += q;
    }
}
console.log([sumofeven, sumofodd]);

// Q13
let randomNumbers = [];

for (let i = 0; i < 5; i++) {
  randomNumbers.push(Math.floor(Math.random() * 100));
}

console.log(randomNumbers);

// Q14
let uniqueNumbers = [];

while (uniqueNumbers.length < 5) {
  let num = Math.floor(Math.random() * 100);

  if (!uniqueNumbers.includes(num)) {
    uniqueNumbers.push(num);
  }
}

console.log(uniqueNumbers);

// Q15
let characters = "abcdefghijklmnopqrstuvwxyz0123456789";
let id = "";

for (let i = 0; i < 6; i++) {
  let randomIndex = Math.floor(Math.random() * characters.length);
  id += characters[randomIndex];
}

console.log(id);
