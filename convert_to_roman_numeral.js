function solution(number){
  // convert the number to a roman numeral
  let romanNum = [];
  number = number.toString().split('');
  for (let i = number.length-1; i>=0; i--){
    let digit = number.slice(i);
    let condition = undefined;
    if (digit.length === 1){
        condition = parseInt(digit.join(''))
      switch(condition){
          case 1:
          romanNum.unshift("I");
          break;
          case 2:
          romanNum.unshift("II");
          break;
          case 3:
          romanNum.unshift("III");
          break;
          case 4:
          romanNum.unshift("IV");
          break;
          case 5:
          romanNum.unshift("V");
          break;
          case 6:
          romanNum.unshift("VI");
          break;
          case 7:
          romanNum.unshift("VII");
          break;
          case 8:
          romanNum.unshift("VIII");
          break;
          case 9:
          romanNum.unshift("IX");
          break;
      }
    }
    else if(digit.length === 2){
      condition = parseInt(digit.join(''))
      switch(true){
          case 20>condition && condition>=10:
          romanNum.unshift("X");
          break;
          case 30>condition && condition>=20:
          romanNum.unshift("XX");
          break;
          case 40>condition && condition>=30:
          romanNum.unshift("XXX");
          break;
          case 50>condition && condition>=40:
          romanNum.unshift("XL");
          break;
          case 60>condition && condition>=50:
          romanNum.unshift("L");
          break;
          case 70>condition && condition>=60:
          romanNum.unshift("LXX");
          break;
          case 80>condition && condition>=70:
          romanNum.unshift("LXXX");
          break;
          case 90>condition && condition>=80:
          romanNum.unshift("XXC");
          break;
          case condition>=90:
          romanNum.unshift("XC");
          break;
      }
    }
    else if(digit.length === 3){
        condition = parseInt(digit.join(''));
      switch(true){
          case 200>condition && condition>=100:
          romanNum.unshift("C");
          break;
          case 300>condition && condition>=200:
          romanNum.unshift("CC");
          break;
          case 400>condition && condition>=300:
          romanNum.unshift("CCC");
          break;
          case 500>condition && condition>=400:
          romanNum.unshift("CD");
          break;
          case 600>condition && condition>=500:
          romanNum.unshift("D");
          break;
          case 700>condition && condition>=600:
          romanNum.unshift("DC");
          break;
          case 800>condition && condition>=700:
          romanNum.unshift("DCC");
          break;
          case 900>condition && condition>=800:
          romanNum.unshift("DCCC");
          break;
          case condition>=900:
          romanNum.unshift("CM");
          break;
      }
    }
    else if(digit.length === 4){
        condition = parseInt(digit.join(''));
      switch(true){
          case 2000>condition && condition>=1000:
          romanNum.unshift("M");
          break;
          case 3000>condition && condition>=2000:
          romanNum.unshift("MM");
          break;
          case condition>=3000:
          romanNum.unshift("MMM");
          break;
      }
    }
  }
  let answer = romanNum.join('');
  return answer;
}

let number = 585;
console.log(solution(number));