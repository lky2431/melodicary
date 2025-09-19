export function findClosest(arr: number[], target: number): number  {
    const n = arr.length;

    if (target >= arr[0]!) return arr[0]!;
    if (target <= arr[n - 1]!) return arr[n - 1]!;

    let left = 0;
    let right = n - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return arr[mid];
        } else if (arr[mid]! > target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    // left is insertion position in descending order array
    const leftValue = arr[left] ?? -Infinity;
    const rightValue = arr[left - 1] ?? Infinity;

    return Math.abs(leftValue - target) < Math.abs(target - rightValue) ? leftValue : rightValue;
}
