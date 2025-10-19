/*
 * A BoundedQueue is a mutable, bounded FIFO data structure
 * of fixed size, with size being set in the constructor
 * A typical Queue is [], [o1], or [o1, o2], where neither o1 nor o2
 * are ever null. Older elements are listed before newer ones.
 */
class BoundedQueue {
    constructor(capacity) {
        if (capacity < 0) {
            throw new RangeError("capacity is less than 0");
        }
        this.capacity = capacity;
        this.elements = [];
        this.size = 0;
        this.front = 0;
        this.back = 0;
    }

    enqueue(element) {
        if (typeof element !== "number" || isNaN(element)) {
            throw new RangeError("element is invalid");
        }
        else if (this.is_full()) {
            throw new Error("queue is full");
        }
        this.size++;
        this.elements[this.back] = element;
        this.back = (this.back + 1) % this.capacity;
    }

    dequeue() {
        if (this.is_empty()) {
            throw new Error("queue is empty");
        }
        this.size--;
        let o = this.elements[this.front];
        this.elements[this.front] = null;
        this.front = (this.front + 1) % this.capacity;
        return o;
    }

    is_empty() {
        return this.size === 0;
    }

    is_full() {
        return this.size === this.capacity;
    }

    toString() {
        let result = "[";
        for (let i = 0; i < this.size; i++) {
            result += this.elements[(this.front + i) % this.capacity];
            if (i < this.size - 1) {
                result += ", ";
            }
        }
        result += "] ";
        result += "is_empty(): " + this.is_empty() + ", is_full(): " + this.is_full();
        return result;
    }
}

/*
bq = new BoundedQueue(10);

console.log(bq.toString());

for (let i = 0; i < 10; i++) {
    bq.enqueue(i);
}

console.log(bq.toString());

for (let i = 0; i < 3; i++) {
    bq.dequeue();
}

console.log(bq.toString());

for (let i = 1; i < 3; i++) {
    bq.enqueue(i);
}

console.log(bq.toString());
*/

// -----------------------------------------------------------------
// ▼▼▼ 以下是你為了作業而撰寫的測試程式碼 ▼▼▼
// -----------------------------------------------------------------

console.log("--- 開始執行 ISP/BCC 測試案例 ---");

console.log("--- 'Constructor' 的 BCC 測試 (嚴格版) ---");

// 測試 C-Base: (Base C1.2: capacity >= 0)
console.log("\n[測試 C-Base: new BQ(3)]");
try {
    let bq = new BoundedQueue(3);
    let expected = "[] is_empty(): true, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 狀態正確: " + bq.toString());
    } else {
        console.log("  FAILED: 狀態錯誤。預期: " + expected + " 實際: " + bq.toString());
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}

// 測試 C-T1: (C1.1: capacity < 0)
console.log("\n[測試 C-T1: new BQ(-1)]");
try {
    new BoundedQueue(-1);
    console.log("  FAILED: 應拋出 'capacity is less than 0' 錯誤");
} catch (e) {
    if (e.message === "capacity is less than 0") {
        console.log("  PASSED: 成功拋出: " + e.message);
    } else {
        console.log("  FAILED: 拋出非預期錯誤: " + e.message);
    }
}


// --- Enqueue 測試 ---

console.log("\n--- 'Enqueue' 的 BCC 測試 (嚴格版) ---");

// 測試 E-Base: (Base E1.1: 有效, Base E2.2: 非滿)
console.log("\n[測試 E-Base: Enqueue (非滿, 有效元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 非滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    bq.enqueue(10); // Base 元素 (E1.1: 有效)
    let expected = "[5, 10] is_empty(): false, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 狀態正確: " + bq.toString());
    } else {
        console.log("  FAILED: 狀態錯誤。預期: " + expected + " 實際: " + bq.toString());
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}

// 測試 E-T1: (E1.2: string, Base E2.2: 非滿)
console.log("\n[測試 E-T1: Enqueue (非滿, string 元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 非滿)
    bq.enqueue("hello"); // 元素 (E1.2)
    console.log("  FAILED: 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出: " + e.message);
    } else {
        console.log("  FAILED: 拋出非預期錯誤: " + e.message);
    }
}

// 測試 E-T2: (E1.3: NaN, Base E2.2: 非滿)
console.log("\n[測試 E-T2: Enqueue (非滿, NaN 元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 非滿)
    bq.enqueue(NaN); // 元素 (E1.3)
    console.log("  FAILED: 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出: " + e.message);
    } else {
        console.log("  FAILED: 拋出非預期錯誤: " + e.message);
    }
}

// 測試 E-T3: (Base E1.1: 有效, E2.1: 全滿)
console.log("\n[測試 E-T3: Enqueue (全滿, 有效元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(1); bq.enqueue(2); bq.enqueue(3); // 建立狀態 (E2.1: 全滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    bq.enqueue(10); // Base 元素 (E1.1: 有效)
    console.log("  FAILED: 應拋出 'queue is full' 錯誤");
} catch (e) {
    if (e.message === "queue is full") {
        console.log("  PASSED: 成功拋出: " + e.message);
    } else {
        console.log("  FAILED: 拋出非預期錯誤: " + e.message);
    }
}

// --- Dequeue 測試 ---

console.log("\n--- 'Dequeue' 的 BCC 測試 (嚴格版) ---");

// 測試 D-Base: (Base D1.2: 非空)
console.log("\n[測試 D-Base: Dequeue (非空)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (D1.2: 非空)
    console.log("  (建立狀態: " + bq.toString() + ")");
    let val = bq.dequeue();
    let expected = "[] is_empty(): true, is_full(): false";
    if (val === 5 && bq.toString() === expected) {
        console.log("  PASSED: 回傳 5 且狀態正確: " + bq.toString());
    } else {
        console.log("  FAILED: 回傳或狀態錯誤。Val=" + val + " State=" + bq.toString());
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}

// 測試 D-T1: (D1.1: 空)
console.log("\n[測試 D-T1: Dequeue (為空)]");
try {
    let bq = new BoundedQueue(3); // 建立狀態 (D1.1: 空)
    bq.dequeue();
    console.log("  FAILED: 應拋出 'queue is empty' 錯誤");
} catch (e) {
    if (e.message === "queue is empty") {
        console.log("  PASSED: 成功拋出: " + e.message);
    } else {
        console.log("  FAILED: 拋出非預期錯誤: " + e.message);
    }
}


console.log("\n--- 測試執行完畢 ---");

console.log("\n--- 'Bonus 1: BVA' 測試 (Capacity 0 & 1) ---");

// 測試 BVA-C0 & E0 (Capacity = 0)
console.log("\n[測試 BVA (Capacity = 0)]");
try {
    let bq = new BoundedQueue(0); // BVA-C0
    console.log("  PASSED: BVA-C0 建立: " + bq.toString());
    try {
        bq.enqueue(10); // BVA-E0
        console.log("  FAILED: BVA-E0 應拋出 'queue is full' 錯誤");
    } catch (e_full) {
        if (e_full.message === "queue is full") {
            console.log("  PASSED: BVA-E0 成功拋出 'queue is full'");
        } else {
            console.log("  FAILED: BVA-E0 拋出非預期錯誤: " + e_full.message);
        }
    }
} catch (e_ctor) {
    console.log("  FAILED: BVA-C0 拋出非預期錯誤: " + e_ctor.message);
}

// 測試 BVA-C1 & E1 & D1 (Capacity = 1)
console.log("\n[測試 BVA (Capacity = 1)]");
try {
    let bq = new BoundedQueue(1); // BVA-C1
    console.log("  (狀態: " + bq.toString() + ")");
    
    bq.enqueue(10); // BVA-E1 (從 size=0 enqueue)
    console.log("  PASSED: BVA-E1 (Enqueue 變滿): " + bq.toString());

    let val = bq.dequeue(); // BVA-D1 (從 size=1 dequeue)
    if (val === 10 && bq.is_empty()) {
        console.log("  PASSED: BVA-D1 (Dequeue 變空): val=" + val + ", " + bq.toString());
    } else {
        console.log("  FAILED: BVA-D1 錯誤。Val=" + val + ", State=" + bq.toString());
    }
} catch (e) {
    console.log("  FAILED: BVA (Cap=1) 測試序列拋出非預期錯誤: " + e);
}

console.log("\n--- 'Bonus 2: 序列/狀態' 測試 (環繞邏輯) ---");
try {
    let bq = new BoundedQueue(3);
    console.log("1. 初始: " + bq.toString() + " (front=0, back=0)");
    
    bq.enqueue(10); // back=1
    bq.enqueue(20); // back=2
    bq.enqueue(30); // back=0 (環繞)
    console.log("2. 填滿 (back 環繞): " + bq.toString() + " (front=0, back=0)");

    let v1 = bq.dequeue(); // front=1
    let v2 = bq.dequeue(); // front=2
    console.log("3. 移除 " + v1 + "," + v2 + ": " + bq.toString() + " (front=2, back=0)");

    bq.enqueue(40); // back=1 (填入 elements[0])
    bq.enqueue(50); // back=2 (填入 elements[1])
    console.log("4. 再次填滿: " + bq.toString() + " (front=2, back=2)");

    let expected = "[30, 40, 50] is_empty(): false, is_full(): true";
    if (bq.toString() !== expected) {
        throw new Error("Back 環繞邏輯失敗。預期: " + expected + " 實際: " + bq.toString());
    }
    console.log("  PASSED: Back 環繞邏輯正確。");

    let v3 = bq.dequeue(); // front=0 (環繞)
    expected = "[40, 50] is_empty(): false, is_full(): false";
    if (v3 === 30 && bq.toString() === expected) {
         console.log("  PASSED: Front 環繞邏輯正確 (移除 " + v3 + ")。");
    } else {
         throw new Error("Front 環繞邏輯失敗。");
    }
} catch (e) {
    console.log("  FAILED: 環繞測試拋出非預期錯誤: " + e.message);
}

console.log("\n--- 'Bonus 3: MCC' 測試 (BCC 遺漏的 2 個案例) ---");

// 測試 MCC-5: (E1.2: string, E2.1: 全滿)
console.log("\n[測試 MCC-5: Enqueue (全滿, string 元素)] - 錯誤優先級測試");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(1); bq.enqueue(2); bq.enqueue(3); // 狀態: 全滿 (E2.1)
    bq.enqueue("hello"); // 元素: string (E1.2)
    console.log("  FAILED: MCC-5 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid' (優先於 'queue is full')");
    } else {
        console.log("  FAILED: MCC-5 拋出非預期錯誤: " + e.message);
    }
}

// 測試 MCC-6: (E1.3: NaN, E2.1: 全滿)
console.log("\n[測試 MCC-6: Enqueue (全滿, NaN 元素)] - 錯誤優先級測試");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(1); bq.enqueue(2); bq.enqueue(3); // 狀態: 全滿 (E2.1)
    bq.enqueue(NaN); // 元素: NaN (E1.3)
    console.log("  FAILED: MCC-6 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid' (優先於 'queue is full')");
    } else {
        console.log("  FAILED: MCC-6 拋出非預期錯誤: " + e.message);
    }
}