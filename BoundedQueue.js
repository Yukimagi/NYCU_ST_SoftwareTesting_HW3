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

// --- Constructor 測試 ---
// 測試 C-T0: 有效值
console.log("\n[測試 C-T0: Constructor 容量 > 0]");
let bq = new BoundedQueue(10);
for (let i = 0; i < 10; i++) {
    bq.enqueue(i);
}

console.log(bq.toString());

// 測試 C-T1: new BoundedQueue(-1)
console.log("\n[測試 C-T1: Constructor 容量 < 0]");
try {
    new BoundedQueue(-1);
    console.log("  FAILED: 應該要拋出錯誤，但沒有。");
} catch (e) {
    if (e.name === "RangeError" && e.message === "capacity is less than 0") {
        console.log("  PASSED: 成功拋出 RangeError: " + e.message);
    } else {
        console.log("  FAILED: 拋出了非預期的錯誤: " + e);
    }
}

// 測試 C-T2: new BoundedQueue(0)
console.log("\n[測試 C-T2: Constructor 容量 = 0]");
try {
    let bq = new BoundedQueue(0);
    console.log("  PASSED: 成功建立物件。");
    console.log("  " + bq.toString()); // 預期: [] is_empty(): true, is_full(): true
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}


// --- Enqueue 測試 ---

console.log("\n--- 'Enqueue' 的完整 BCC 測試 ---");

// 測試 E-Base: Enqueue (Base 狀態: 部分滿, Base 元素: 有效)
console.log("\n[測試 E-Base: Enqueue (部分滿, 有效元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 部分滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    bq.enqueue(10); // 執行 Base 元素 (E1.1: 有效)
    
    // 驗證最終狀態
    let expected = "[5, 10] is_empty(): false, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 狀態正確。");
        console.log("  (最終狀態: " + bq.toString() + ")");
    } else {
        console.log("  FAILED: 狀態錯誤。");
        console.log("  (預期: " + expected + ")");
        console.log("  (實際: " + bq.toString() + ")");
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}

// 測試 E-T1: Enqueue (Base 狀態: 部分滿, 元素: string)
console.log("\n[測試 E-T1: Enqueue (部分滿, string 元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 部分滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    bq.enqueue("hello"); // 執行 (E1.2: 非 number)
    
    console.log("  FAILED: 應該要拋出錯誤，但沒有。");
} catch (e) {
    if (e.name === "RangeError" && e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 RangeError: " + e.message);
    } else {
        console.log("  FAILED: 拋出了非預期的錯誤: " + e);
    }
}

// 測試 E-T2: Enqueue (Base 狀態: 部分滿, 元素: NaN)
console.log("\n[測試 E-T2: Enqueue (部分滿, NaN 元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立 Base 狀態 (E2.2: 部分滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    bq.enqueue(NaN); // 執行 (E1.3: NaN)
    
    console.log("  FAILED: 應該要拋出錯誤，但沒有。");
} catch (e) {
    if (e.name === "RangeError" && e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 RangeError: " + e.message);
    } else {
        console.log("  FAILED: 拋出了非預期的錯誤: " + e);
    }
}

// 測試 E-T3: Enqueue (狀態: 空的, Base 元素: 有效)
console.log("\n[測試 E-T3: Enqueue (佇列為空, 有效元素)]");
try {
    let bq = new BoundedQueue(3); // 建立狀態 (E2.1: 空的)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    bq.enqueue(10); // 執行 Base 元素 (E1.1: 有效)
    
    // 驗證最終狀態
    let expected = "[10] is_empty(): false, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 狀態正確。");
        console.log("  (最終狀態: " + bq.toString() + ")");
    } else {
        console.log("  FAILED: 狀態錯誤。");
        console.log("  (預期: " + expected + ")");
        console.log("  (實際: " + bq.toString() + ")");
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}

// 測試 E-T4: Enqueue (狀態: 全滿, Base 元素: 有效)
// (這就是你貼上來的那個測試)
console.log("\n[測試 E-T4: Enqueue (佇列全滿, 有效元素)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5);
    bq.enqueue(6);
    bq.enqueue(7); // 建立狀態 (E2.3: 全滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    bq.enqueue(10); // 執行 Base 元素 (E1.1: 有效)
    
    console.log("  FAILED: 應該要拋出錯誤，但沒有。");
} catch (e) {
    if (e.name === "Error" && e.message === "queue is full") {
        console.log("  PASSED: 成功拋出 Error: " + e.message);
    } else {
        console.log("  FAILED: 拋出了非預期的錯誤: " + e);
    }
}

// --- Dequeue 測試 ---

// 測試 D-Base: 佇列部分滿時 Dequeue
console.log("\n--- 'Dequeue' 的完整 BCC 測試 ---");

// 測試 D-Base: Dequeue (Base 狀態: 部分滿, 1 < size < capacity)
console.log("\n[測試 D-Base: Dequeue (部分滿)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5);
    bq.enqueue(6); // 建立 Base 狀態 (D1.3: size=2)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    let val = bq.dequeue(); // 執行 Dequeue
    
    // 驗證回傳值
    if (val === 5) {
        console.log("  PASSED: 回傳值正確 (val = 5)");
    } else {
        console.log("  FAILED: 回傳值錯誤 (val = " + val + ")");
    }
    
    // 驗證最終狀態
    let expected = "[6] is_empty(): false, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 最終狀態正確。");
        console.log("  (最終狀態: " + bq.toString() + ")");
    } else {
        console.log("  FAILED: 最終狀態錯誤。");
        console.log("  (預期: " + expected + ")");
        console.log("  (實際: " + bq.toString() + ")");
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}


// 測試 D-T1: Dequeue (狀態: 空的)
console.log("\n[測試 D-T1: Dequeue (佇列為空)]");
try {
    let bq = new BoundedQueue(3); // 建立狀態 (D1.1: size=0)
    console.log("  (建立狀態: " + bq.toString() + ")");

    bq.dequeue(); // 嘗試在全空時移除
    console.log("  FAILED: 應該要拋出錯誤，但沒有。");
} catch (e) {
    if (e.name === "Error" && e.message === "queue is empty") {
        console.log("  PASSED: 成功拋出 Error: " + e.message);
    } else {
        console.log("  FAILED: 拋出了非預期的錯誤: " + e);
    }
}

// 測試 D-T2: Dequeue (狀態: size = 1)
console.log("\n[測試 D-T2: Dequeue (佇列 size=1)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5); // 建立狀態 (D1.2: size=1)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    let val = bq.dequeue(); // 執行 Dequeue
    
    // 驗證回傳值
    if (val === 5) {
        console.log("  PASSED: 回傳值正確 (val = 5)");
    } else {
        console.log("  FAILED: 回傳值錯誤 (val = " + val + ")");
    }
    
    // 驗證最終狀態 (應變為空)
    let expected = "[] is_empty(): true, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 最終狀態正確 (佇列變空)。");
        console.log("  (最終狀態: " + bq.toString() + ")");
    } else {
        console.log("  FAILED: 最終狀態錯誤。");
        console.log("  (預期: " + expected + ")");
        console.log("  (實際: " + bq.toString() + ")");
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}


// 測試 D-T3: Dequeue (狀態: 全滿)
console.log("\n[測試 D-T3: Dequeue (佇列全滿)]");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(5);
    bq.enqueue(6);
    bq.enqueue(7); // 建立狀態 (D1.4: size=3, 全滿)
    console.log("  (建立狀態: " + bq.toString() + ")");
    
    let val = bq.dequeue(); // 執行 Dequeue
    
    // 驗證回傳值
    if (val === 5) {
        console.log("  PASSED: 回傳值正確 (val = 5)");
    } else {
        console.log("  FAILED: 回傳值錯誤 (val = " + val + ")");
    }
    
    // 驗證最終狀態 (應變為部分滿)
    let expected = "[6, 7] is_empty(): false, is_full(): false";
    if (bq.toString() === expected) {
        console.log("  PASSED: 最終狀態正確 (佇列變部分滿)。");
        console.log("  (最終狀態: " + bq.toString() + ")");
    } else {
        console.log("  FAILED: 最終狀態錯誤。");
        console.log("  (預期: " + expected + ")");
        console.log("  (實際: " + bq.toString() + ")");
    }
} catch (e) {
    console.log("  FAILED: 拋出了非預期的錯誤: " + e);
}


console.log("\n--- 測試執行完畢 ---");

console.log("\n--- 'Bonus 1: BVA' 測試 (Capacity = 1) ---");

// 測試 BVA-E1 & E2 & D1 & D2 (在一個序列中完成)
try {
    console.log("\n[測試 BVA-C1: new BQ(1)]");
    let bq = new BoundedQueue(1); // BVA-C1
    console.log("  PASSED: 建立 " + bq.toString());

    console.log("\n[測試 BVA-E1: Enqueue 到 capacity=1]");
    bq.enqueue(10); // BVA-E1
    console.log("  PASSED: Enqueue 成功: " + bq.toString());

    console.log("\n[測試 BVA-E2: Enqueue 到已滿 (capacity=1)]");
    try {
        bq.enqueue(20); // BVA-E2
        console.log("  FAILED: BVA-E2 應拋出 'queue is full' 錯誤");
    } catch (e) {
        if (e.message === "queue is full") {
            console.log("  PASSED: 成功拋出 'queue is full'");
        } else {
            console.log("  FAILED: BVA-E2 拋出非預期錯誤: " + e.message);
        }
    }

    console.log("\n[測試 BVA-D1: Dequeue 從已滿 (capacity=1)]");
    let val = bq.dequeue(); // BVA-D1
    if (val === 10 && bq.is_empty() && !bq.is_full()) {
        console.log("  PASSED: Dequeue 成功 (val=10)，佇列變空: " + bq.toString());
    } else {
        console.log("  FAILED: BVA-D1 Dequeue 失敗 (val=" + val + ")");
    }

    console.log("\n[測試 BVA-D2: Dequeue 從已空 (capacity=1)]");
    try {
        bq.dequeue(); // BVA-D2
        console.log("  FAILED: BVA-D2 應拋出 'queue is empty' 錯誤");
    } catch (e) {
        if (e.message === "queue is empty") {
            console.log("  PASSED: 成功拋出 'queue is empty'");
        } else {
            console.log("  FAILED: BVA-D2 拋出非預期錯誤: " + e.message);
        }
    }
    
} catch (e) {
    console.log("  FAILED: BVA 測試序列拋出非預期錯誤: " + e);
}

console.log("\n--- 'Bonus 2: 序列/狀態' 測試 (環繞邏輯) ---");

try {
    let bq = new BoundedQueue(3);
    console.log("1. 初始狀態: " + bq.toString());
    // 內部狀態: front=0, back=0, size=0

    // 步驟 2-4: 填滿佇列，迫使 back 環繞
    bq.enqueue(10); // back -> 1
    bq.enqueue(20); // back -> 2
    bq.enqueue(30); // back -> (2+1)%3 = 0  *** back 環繞 ***
    console.log("2. 填滿之後 (back 環繞): " + bq.toString());
    // 預期: [10, 20, 30], front=0, back=0, size=3

    // 步驟 5-6: 移除元素，移動 front
    bq.dequeue(); // front -> 1
    bq.dequeue(); // front -> 2
    console.log("3. 移除 2 個元素後: " + bq.toString());
    // 預期: [30], front=2, back=0, size=1

    // 步驟 7-8: 再次加入元素，填滿 "環繞" 過的空間
    bq.enqueue(40); // back -> 1, 填入 elements[0]
    bq.enqueue(50); // back -> 2, 填入 elements[1]
    console.log("4. 再次填滿 (使用環繞空間) 後: " + bq.toString());
    // 預期: [30, 40, 50], front=2, back=2, size=3

    let expected_state = "[30, 40, 50] is_empty(): false, is_full(): true";
    if (bq.toString() !== expected_state) {
        throw new Error("back 環繞邏輯失敗。預期: " + expected_state + " 實際: " + bq.toString());
    } else {
        console.log("  PASSED: back 環繞邏輯正確。");
    }

    // 步驟 9: 移除元素，迫使 front 環繞
    let v = bq.dequeue(); // front -> (2+1)%3 = 0  *** front 環繞 ***
    console.log("5. 移除元素 (front 環繞) 後: " + bq.toString());
    expected_state = "[40, 50] is_empty(): false, is_full(): false";
    if (v === 30 && bq.toString() === expected_state) {
         console.log("  PASSED: front 環繞邏輯正確 (移除 " + v + ")。");
    } else {
         throw new Error("front 環繞邏輯失敗。");
    }

} catch (e) {
    console.log("  FAILED: 環繞測試拋出非預期錯誤: " + e.message);
}

console.log("\n--- 'Bonus 3: MCC' 測試 (BCC 遺漏的 4 個案例) ---");

// 測試 MCC-4: (E1.2: string, E2.1: 空)
console.log("\n[測試 MCC-4: Enqueue (空, string 元素)]");
try {
    let bq = new BoundedQueue(3); // 狀態: 空 (E2.1)
    bq.enqueue("hello"); // 元素: string (E1.2)
    console.log("  FAILED: MCC-4 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid'");
    } else {
        console.log("  FAILED: MCC-4 拋出非預期錯誤: " + e.message);
    }
}

// 測試 MCC-6: (E1.2: string, E2.3: 全滿)
console.log("\n[測試 MCC-6: Enqueue (全滿, string 元素)] - 錯誤優先級測試");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(1); bq.enqueue(2); bq.enqueue(3); // 狀態: 全滿 (E2.3)
    bq.enqueue("hello"); // 元素: string (E1.2)
    console.log("  FAILED: MCC-6 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid' (優先於 'queue is full')");
    } else {
        console.log("  FAILED: MCC-6 拋出非預期錯誤: " + e.message);
    }
}

// 測試 MCC-7: (E1.3: NaN, E2.1: 空)
console.log("\n[測試 MCC-7: Enqueue (空, NaN 元素)]");
try {
    let bq = new BoundedQueue(3); // 狀態: 空 (E2.1)
    bq.enqueue(NaN); // 元素: NaN (E1.3)
    console.log("  FAILED: MCC-7 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid'");
    } else {
        console.log("  FAILED: MCC-7 拋出非預期錯誤: " + e.message);
    }
}

// 測試 MCC-9: (E1.3: NaN, E2.3: 全滿)
console.log("\n[測試 MCC-9: Enqueue (全滿, NaN 元素)] - 錯誤優先級測試");
try {
    let bq = new BoundedQueue(3);
    bq.enqueue(1); bq.enqueue(2); bq.enqueue(3); // 狀態: 全滿 (E2.3)
    bq.enqueue(NaN); // 元素: NaN (E1.3)
    console.log("  FAILED: MCC-9 應拋出 'element is invalid' 錯誤");
} catch (e) {
    if (e.message === "element is invalid") {
        console.log("  PASSED: 成功拋出 'element is invalid' (優先於 'queue is full')");
    } else {
        console.log("  FAILED: MCC-9 拋出非預期錯誤: " + e.message);
    }
}