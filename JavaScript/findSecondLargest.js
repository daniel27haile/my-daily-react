

function secondLargest(arr){
  /*

if num is bigger than largest:
  update largest
else if num is bigger than second:
  update second
*/
  let second = -Infinity,
    largest = -Infinity;

  for (let num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num !== largest) {
      second = num;
    }
  }
  return second;
}

console.log(secondLargest([21, 3, 2, 65, 88, 99]));//88
