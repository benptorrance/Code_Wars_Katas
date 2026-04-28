n = 456
console.log(digital_root(n));


function digital_root(n) {
    console.log((n-1) % 9);
    return (n - 1) % 9 + 1;
  
}