//1,文字列の長さを返す関数
export function getlength(str: string): number {
  return str.length;
}

const str = "Hello, TypeScript!";
console.log(getlength(str));

//2,数値の配列から偶数だけを取り出す
export function outnumber(numbers: number[]): number[] {
  const array: number[] = [];
  for(const num of numbers){//配列の中身を一つずつ取り出すfor 変数of 配列で未定義でも使える
    if(num % 2 === 0){
      array.push(num);
    }
  }
  return array;
}

const numberA = [1, 2, 3, 4, 5, 6];
console.log(outnumber(numberA));

//3,文字列を逆さにする
export function reversetext(str: string): string {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {//文字列の長さ-1から0まで1ずつ減らしながら繰り返す
    reversed += str[i];
  }
  return reversed;
}

const strA = "Helloこんにちはー";
console.log(reversetext(strA));