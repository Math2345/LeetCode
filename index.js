const maxArea = heights => {
  let l = 0, r = heights.length - 1, res = 0;
  while (l < r) {
    res = Math.max(res, (r - l) * Math.min(heights[l], heights[r]));
    heights[l] < heights[r] ? l++ : r--;
  }
  return res;
};

const search = (nums, target) => {
  let left = 0, right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    nums[mid] < target ? left = mid + 1 : right = mid - 1;
  }

  return -1;
};

console.log(maxArea([1,8,6,2,5,4,8,3,7]))
console.log(search([-1,0,3,5,9,12], 9))