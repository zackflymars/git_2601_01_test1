//实现一个冒泡的排序
function bubble(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j]
        arr[j] = arr[j + 1]
        arr[j + 1] = temp
      }
    }
  }
}
//实现一个选择排序
function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIndex = i
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j
      }
    }
    if (minIndex !== i) {
      let temp = arr[i]
      arr[i] = arr[minIndex]
      arr[minIndex] = temp
    }
  }
}

console.log('选择排序函数已定义')

//测试冒泡排序
let arr = [3, 2, 1, 4, 5]
bubble(arr)
console.log(arr)

//定义一个用户数组
const userArr = [
  {
    ID: '张三',
    age1: 18,
    sex2: '男',
  },
  {
    ID: '李四',
    age1: 20,
    sex2: '男',
  },
  {
    ID: '王五',
    age1: 22,
    sex2: '男',
  },
]

//实现一个函数,查找价格高于某个阈值的商品
function findHighPriceProducts(arr, threshold) {
  let highPriceProducts = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].price > threshold) {
      highPriceProducts.push(arr[i])
    }
  }
  return highPriceProducts
}

//实现一个函数,查找库存少于某个阈值的商品
function findLowStockProducts(arr, threshold) {
  let lowStockProducts1 = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].stock < threshold) {
      lowStockProducts1.push(arr[i])
    }
  }
  return lowStockProducts1
}
