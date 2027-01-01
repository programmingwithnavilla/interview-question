# Algorithms and Data Structures

## 033. How do you implement binary search on a sorted array? ★

جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.

> Binary Search برای آرایه‌ای که بر اساس همان Comparator مرتب شده استفاده می‌شود. دو اندیس left و right را روی بازه بسته نگه می‌دارم و عنصر mid را با هدف مقایسه می‌کنم. اگر برابر باشد پاسخ اندیس mid است؛ اگر مقدار هدف بزرگ‌تر از عنصر میانی باشد همه اندیس‌های سمت چپ و خود mid حذف می‌شوند و left=mid+1 می‌شود. برای مقدار کوچک‌تر right=mid-1 است. با این ناوردا در صورت وجود هدف، همیشه داخل بازه باقی می‌ماند و اندازه بازه هر بار حدود نصف می‌شود. زمان O(log n) و حافظه نسخه حلقه‌ای O(1) است. برای آرایه خالی یا هدف ناموجود -1 برمی‌گردانم؛ برای یافتن اولین تکرار باید Lower Bound استفاده شود.

**Example** در [2,5,8,12,16] با هدف ۱۲، اول mid=2 مقدار 8، سپس بازه [3,4] و mid=3 مقدار 12 بررسی می‌شود. نتیجه اندیس 3 است.

```js
function binary(a,x) {
  let l=0, r=a.length-1
  while(l<=r){
    const m=l+Math.floor((r-l)/2)
    if(a[m]===x) return m
    if(a[m]<x) l=m+1
    else r=m-1
  }
  return -1
}
```

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

**کلیدواژه‌ها** binary search باینری سرچ جستجوی دودویی جست و جو log n

## 034. Should you sort an array before searching it? ★

آرایه نامرتب است، برای سرچ اول مرتب کنیم؟

> برای یک جست‌وجو روی Array نامرتب، Linear Search با زمان O(n) و فضای O(1) معمولاً ارزان‌تر از Sort مقایسه‌ای با زمان O(n log n) است. اگر q جست‌وجوی دقیق یا Range Query داشته باشم، یک بار Sort و سپس Binary Search هزینه O(n log n + q log n) ایجاد می‌کند، در حالی که پیمایش تکراری O(nq) است. اگر فقط membership یا Lookup دقیق نیاز باشد، HashSet یا Map با ساخت مورد انتظار O(n)، Lookup مورد انتظار O(1) و فضای O(n) مناسب‌تر است. داده مرتب برای بازه، نزدیک‌ترین مقدار، ترتیب خروجی و حافظه محدود ارزش دارد. هزینه Updateهای بعدی و نیاز به حفظ اندیس اصلی را هم در انتخاب لحاظ می‌کنم.

**Example** برای ۱۰هزار کد روی یک میلیون رکورد اگر فقط وجود کدها مهم است از Set استفاده می‌کنم؛ اگر بازه قیمت یا ترتیب نیاز باشد، Array مرتب و Binary Search مناسب‌تر است.

**Follow-up questions** #033 جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید. · #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

**کلیدواژه‌ها** sort before search linear lookup hash set map جستجو مرتب سازی پیش پردازش

## 035. How do you sort numbers and use multiple sort keys in JavaScript? ★

مرتب‌سازی عددی و چندمعیاره در JavaScript چطور است؟

> Array.sort در JavaScript به‌صورت پیش‌فرض مقادیر را به رشته تبدیل و مقایسه می‌کند، بنابراین ترتیب عددی لزوماً درست نیست. برای اعداد صعودی Comparator برابر a-b و برای نزولی b-a است. Comparator باید علامت منفی، صفر یا مثبت سازگار برگرداند و رابطه مقایسه Transitive باشد. در چند کلید، ابتدا معیار اصلی و در تساوی معیار دوم را اعمال می‌کنم. sort ورودی را تغییر می‌دهد؛ برای حفظ آن کپی یا toSorted در Runtime پشتیبان استفاده می‌کنم. Sort استاندارد JavaScript پایدار است، اما الگوریتم یا پیچیدگی دقیق مشخص نمی‌کند؛ در تحلیل معمول مرتب‌سازی مقایسه‌ای انتظار O(n log n) را لحاظ می‌کنم.

**Example** [10,2,1] با مرتب‌سازی عددی به [1,2,10] تبدیل می‌شود. در لیست سفارش ابتدا score نزولی و با تساوی id صعودی مقایسه می‌شود تا ترتیب قابل پیش‌بینی باشد.

```js
const nums = [10,2,1]
const sorted = [...nums].sort((a,b)=>a-b) // [1,2,10]
const rank = rows => [...rows].sort((a,b)=>b.score-a.score || a.id-b.id)
```

**Follow-up questions** #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید. · #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

**کلیدواژه‌ها** array sort comparator numeric toSorted ascending descending سورت آرایه جاوا اسکریپت

## 036. How do you find the first and last occurrence of a value? ★

اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

> برای یافتن اولین و آخرین وقوع در Array مرتب، دو جست‌وجوی مرزی انجام می‌دهم. Lower Bound اولین اندیسی است که مقدار آن بزرگ‌تر یا مساوی x باشد و Upper Bound اولین اندیسی که مقدارش بزرگ‌تر از x است. بازه جست‌وجو را نیمه‌باز [left,right) نگه می‌دارم تا جواب بتواند n هم باشد. اگر Lower Bound و Upper Bound برابر شوند، هیچ وقوعی نداریم و -1,-1 برمی‌گردانم؛ در غیر این صورت بازه جواب از Lower Bound تا Upper Bound−1 است. تعداد وقوع هم تفاضل همین دو مرز است. زمان کل O(log n) و فضای O(1) است، حتی اگر هدف بارها تکرار شده باشد.

**Example** در [1,2,2,2,4] و x=2، Lower Bound=1 و Upper Bound=4 است. اولین اندیس 1، آخرین اندیس 3 و تعداد تکرار 3 می‌شود.

```js
function bound(a,x,upper=false){
  let l=0,r=a.length
  while(l<r){
    const m=Math.floor((l+r)/2)
    if(a[m]<x || (upper && a[m]===x)) l=m+1
    else r=m
  }
  return l
}
function range(a,x){
  const i=bound(a,x), j=bound(a,x,true)
  return i===j ? [-1,-1] : [i,j-1]
}
```

**Follow-up questions** #322 چطور آخرین مقدار کوچک‌تر از یک آستانه را پیدا کنیم؟ · #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

**کلیدواژه‌ها** lower bound upper bound first last occurrence duplicate تعداد تکرار مرز

## 037. How do quicksort, merge sort and heapsort compare? ★

Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

> Merge Sort آرایه را نصف و قسمت‌های مرتب را ادغام می‌کند. زمان آن در بهترین، میانگین و بدترین حالت O(n log n) است و برای پیاده‌سازی معمول روی Array به O(n) بافر نیاز دارد. Heap Sort ابتدا Max Heap می‌سازد و سپس ریشه را به انتهای بخش نامرتب می‌برد؛ زمان بدترین حالت O(n log n) و فضای اضافی نسخه In-place برابر O(1) است ولی معمولاً پایدار نیست. Quick Sort با Partition حول Pivot کار می‌کند، زمان مورد انتظار با Pivot تصادفی O(n log n) و بدترین حالت O(n²) است. نسخه In-place با Recursion معمولاً فضای پشته مورد انتظار O(log n) و بدترین O(n) دارد. Merge Sort پایدار، Quick Sort دارای Locality مناسب و Heap Sort دارای تضمین زمانی و فضای کم است.

**Example** برای مرتب‌سازی گزارش روی چند کلید مساوی از Stable Merge Sort و برای حافظه محدود با تضمین بدترین حالت از Heap Sort استفاده می‌کنم. برای داده RAM و Pivot مناسب Quick Sort اغلب سریع است.

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #042 Quick Sort را بدون sort پیاده کنید.

**کلیدواژه‌ها** مرتب سازی سریع ادغامی هیپ کوییک سورت مرج سورت pivot stable

## 038. How do you merge sorted arrays and implement merge sort? ★

ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

> برای Merge دو Array مرتب با اندازه m و n، دو اشاره‌گر به ابتدای آن‌ها می‌گذارم و در هر مرحله کوچک‌ترین مقدار فعلی را وارد خروجی و اشاره‌گر همان طرف را جلو می‌برم. پس از اتمام یکی، باقی‌مانده طرف دیگر را یکجا اضافه می‌کنم. Invariant این است که خروجی همیشه مرتب و شامل کوچک‌ترین عناصر مصرف‌شده است. زمان Merge برابر O(m+n) و فضای خروجی O(m+n) است. Merge Sort داده را تا زیرآرایه‌های تک‌عضوی تقسیم و در هر سطح Merge خطی انجام می‌دهد؛ عمق O(log n)، زمان O(n log n) و اوج حافظه نسخه با بافر O(n) است. در تساوی ابتدا عنصر چپ انتخاب می‌شود تا پایداری حفظ شود.

**Example** ادغام [1,4] و [2,3] با مقایسه 1 و 2 شروع می‌شود و نتیجه [1,2,3,4] است. آرایه خالی بدون مقایسه اضافی به طرف دیگر Merge می‌شود.

```js
function merge(a,b){
  const out=[]
  let i=0,j=0
  while(i<a.length && j<b.length)
    out.push(a[i]<=b[j]?a[i++]:b[j++])
  return out.concat(a.slice(i),b.slice(j))
}
function mergeSort(a){
  if(a.length<2) return a.slice()
  const m=Math.floor(a.length/2)
  return merge(mergeSort(a.slice(0,m)), mergeSort(a.slice(m)))
}
```

**Follow-up questions** #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید. · #042 Quick Sort را بدون sort پیاده کنید.

**کلیدواژه‌ها** merge two sorted arrays divide conquer تقسیم حل ترکیب ادغام دو لیست

## 039. How do you search a rotated sorted array in logarithmic time? ★

در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

> در آرایه مرتب صعودی چرخیده با عناصر یکتا، در هر بازه حداقل یکی از نیمه‌ها مرتب است. اگر a[left] <= a[mid]، نیمه چپ مرتب است و با مقایسه هدف با حدود آن تصمیم می‌گیرم کدام نیمه حذف شود؛ در غیر این صورت نیمه راست مرتب است. ابتدا برابری mid و هدف را بررسی می‌کنم. با حذف تقریباً نصف بازه در هر مرحله، زمان O(log n) و فضای O(1) است. اگر مقدار تکراری مجاز باشد، حالت a[left]=a[mid]=a[right] می‌تواند تشخیص نیمه مرتب را مبهم کند و نیاز به کوچک کردن تدریجی مرزها داشته باشد؛ در بدترین حالت زمان O(n) می‌شود. نسخه نمونه برای عناصر یکتا نوشته شده است.

**Example** در [4,5,6,7,0,1,2] با هدف صفر، نیمه چپ تا 7 مرتب است ولی صفر در آن قرار ندارد؛ بنابراین به نیمه راست می‌روم و اندیس 4 را پیدا می‌کنم.

```js
function rotated(a,x){
  let l=0,r=a.length-1
  while(l<=r){
    const m=Math.floor((l+r)/2)
    if(a[m]===x) return m
    if(a[l]<=a[m]){
      if(a[l]<=x && x<a[m]) r=m-1
      else l=m+1
    } else if(a[m]<x && x<=a[r]) l=m+1
    else r=m-1
  }
  return -1
}
```

**Follow-up questions** #033 جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید. · #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

**کلیدواژه‌ها** rotated sorted array pivot باینری سرچ چرخشی

## 040. How do you find the top 10 values in a stream? ★

ده مقدار بزرگ‌تر از جریان چند میلیون عدد را چگونه نگه داریم؟

> برای پیدا کردن K مقدار بزرگ از Stream، یک Min Heap با حداکثر K عضو نگه می‌دارم. تا پر شدن Heap، هر عدد را درج می‌کنم. پس از آن ریشه کوچک‌ترین عضو Top K فعلی است و هر ورودی کوچک‌تر یا مساوی آن نمی‌تواند مجموعه برتر را تغییر دهد. اگر ورودی بزرگ‌تر باشد، ریشه را حذف و مقدار جدید را درج می‌کنم. هر درج یا حذف O(log K)، مجموع زمان O(n log(K+1)) و فضای O(K) است. اگر خروجی باید مرتب باشد، فقط K عضو نهایی را مرتب می‌کنم. برای K=0 خروجی خالی است و اگر کمتر از K مقدار برسد همه آن‌ها خروجی‌اند.

**Example** برای [5,1,9,7,2] و K=3، ابتدا Heap شامل 1،5،9 است. 7 جای 1 را می‌گیرد و 2 رد می‌شود؛ Top 3 نهایی 9،7،5 است.

```js
class AlgoHeap {
  constructor(compare = (a, b) => a - b) {
    this.items = [];
    this.compare = compare;
  }
  get size() { return this.items.length; }
  peek() { return this.items[0]; }

  push(value) {
    const a = this.items;
    a.push(value);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.compare(a[p], a[i]) <= 0) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  pop() {
    const a = this.items;
    if (!a.length) return undefined;
    const root = a[0], tail = a.pop();
    if (!a.length) return root;
    a[0] = tail;
    let i = 0;
    while (true) {
      const left = 2 * i + 1, right = left + 1;
      let best = i;
      if (left < a.length && this.compare(a[left], a[best]) < 0) best = left;
      if (right < a.length && this.compare(a[right], a[best]) < 0) best = right;
      if (best === i) break;
      [a[i], a[best]] = [a[best], a[i]];
      i = best;
    }
    return root;
  }
}

function topKValues(values, k) {
  if (!Number.isInteger(k) || k < 0) throw new RangeError("Invalid k");
  if (k === 0) return [];
  const heap = new AlgoHeap();
  for (const value of values) {
    if (heap.size < k) heap.push(value);
    else if (value > heap.peek()) {
      heap.pop();
      heap.push(value);
    }
  }
  const result = [];
  while (heap.size) result.push(heap.pop());
  return result.reverse();
}
```

**Follow-up questions** #401 چطور میانه اعداد یک جریان پیوسته را نگه داریم؟

**کلیدواژه‌ها** top k kth largest min heap priority queue stream کی امین بزرگترین

## 041. How do you merge overlapping intervals? ★

بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟

> برای ادغام Intervalها ابتدا آن‌ها را براساس Start مرتب می‌کنم. سپس آخرین بازه Mergeشده را نگه می‌دارم. در بازه بسته، اگر Start بعدی <= End فعلی باشد دو بازه هم‌پوشانی یا تلاقی دارند و End جدید برابر Max دو End است. در غیر این صورت بازه قبلی را نهایی و بازه جدید را اضافه می‌کنم. مرتب بودن Startها تضمین می‌کند لازم نیست به بازه‌های قبلی برگردم. زمان O(n log n) و فضای خروجی O(n) است؛ اگر ورودی از قبل مرتب باشد Sweep فقط O(n) است. برای بازه‌های نیمه‌باز [s,e) قانون تداخل Start < End است مگر اینکه بخواهم بازه‌های متصل را هم یکی کنم.

**Example** [1,6] و [2,3] و [5,8] با Merge به [1,8] تبدیل می‌شوند. در نیمه‌باز [1,2) و [2,3) جلسه‌ها تداخل واقعی ندارند.

```js
function intervals(rows){
  const out=[]
  for(const [s,e] of [...rows].sort((a,b)=>a[0]-b[0])){
    const last=out.at(-1)
    if(last && s<=last[1]) last[1]=Math.max(last[1],e)
    else out.push([s,e])
  }
  return out
}
```

**Follow-up questions** #360 چطور تداخل بازه‌های زمانی جلسه‌ها را تشخیص دهیم؟ · #362 چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟

**کلیدواژه‌ها** merge intervals overlap meeting rooms ادغام بازه تداخل

## 042. How do you implement quicksort without Array.sort?

Quick Sort را بدون sort پیاده کنید.

> Quick Sort بر اساس Divide and Conquer یک Pivot انتخاب می‌کند و اعضا را به سه بخش کوچک‌تر، مساوی و بزرگ‌تر تقسیم می‌کند. فقط بخش‌های کوچک‌تر و بزرگ‌تر نیاز به مرتب‌سازی دارند؛ بخش مساوی به کاهش کار روی تکرارها کمک می‌کند. در هر سطح هزینه Partition خطی است و با Pivot تصادفی انتظار می‌رود تقسیم‌ها به‌اندازه کافی متوازن باشند، پس زمان مورد انتظار O(n log n) است. Pivot نامناسب می‌تواند تقسیم‌های یک‌طرفه و زمان O(n²) بسازد. نسخه آموزشی با Arrayهای lo، eq و hi خواناست ولی In-place نیست و در تقسیم نامتوازن ممکن است حافظه و عمق پشته زیادی مصرف کند. نسخه In-place با Partition درست و کنترل Recursion فضای کمتری نیاز دارد.

**Example** در [3,2,3,1] با Pivot=3، گروه مساوی [3,3] است و فقط [2,1] مرتب می‌شود؛ نتیجه [1,2,3,3] است.

```js
function quick(a){
  if(a.length<2) return a.slice()
  const p=a[Math.floor(Math.random()*a.length)]
  const lo=[],eq=[],hi=[]
  for(const x of a) (x<p?lo:x>p?hi:eq).push(x)
  return quick(lo).concat(eq,quick(hi))
}
```

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

**کلیدواژه‌ها** partition quicksort الگوریتم مرتب سازی محور تصادفی

## 043. How do insertion, bubble and selection sort differ?

فرق Insertion و Bubble و Selection چیست؟

> Insertion Sort پیشوند مرتب می‌سازد و هر عنصر بعدی را با Shift کردن عناصر بزرگ‌تر در جای مناسب قرار می‌دهد. زمان آن برای داده تقریباً یا کاملاً مرتب می‌تواند O(n) باشد، اما در حالت بد O(n²) است. Bubble Sort با مقایسه و جابه‌جایی همسایه‌ها عنصر بزرگ‌تر را به انتها می‌رساند و اگر در یک دور Swap نداشته باشیم زود متوقف می‌شود. Selection Sort هر بار کمینه بخش نامرتب را پیدا و به ابتدا منتقل می‌کند؛ حتی ورودی مرتب O(n²) مقایسه دارد ولی فقط O(n) جابه‌جایی انجام می‌دهد. هر سه در نسخه‌های ساده O(1) فضای اضافی دارند. Insertion و Bubble با شرط مقایسه مناسب پایدارند؛ Selection معمولاً ناپایدار است.

**Example** برای آرایه [1,2,4,3,5]، Insertion فقط یک جابه‌جایی عمده لازم دارد و از مرتب‌سازی عمومی روی آرایه‌های بسیار کوچک یا تقریباً مرتب مناسب‌تر است.

```js
function insertion(a){
  for(let i=1;i<a.length;i++){
    const x=a[i]
    let j=i
    while(j>0 && a[j-1]>x){a[j]=a[j-1];j--}
    a[j]=x
  }
  return a
}
```

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

**کلیدواژه‌ها** سورت حبابی درجی انتخابی insertion sort nearly sorted

## 044. How do you solve Two Sum with duplicate values?

مسئلهٔ Two Sum با عدد تکراری را حل کنید.

> برای Two Sum روی آرایه نامرتب از Hash Map مقدار به اندیس استفاده می‌کنم. در هر مرحله x را می‌خوانم و بررسی می‌کنم complement=t−x قبلاً در Map ثبت شده یا نه. اگر وجود داشت، اندیس قبلی و اندیس فعلی یک زوج متمایز می‌سازند. اگر نبود، x و اندیس آن را ثبت می‌کنم. بررسی قبل از درج تضمین می‌کند همان عنصر دوبار استفاده نشود و مقادیر تکراری هم درست مدیریت شوند. هزینه زمانی مورد انتظار O(n) و فضای O(n) است. اگر ورودی مرتب و فقط زوج مقدار یا اندیس در ترتیب فعلی خواسته شود، Two Pointers با O(n) زمان و O(1) فضای اضافی نیز مناسب است.

**Example** در [3,3] با هدف 6، اولی را ثبت می‌کنم و هنگام دومی مکمل 3 را در اندیس 0 می‌بینم. پاسخ [0,1] است.

```js
function twoSum(a,t){
  const seen=new Map()
  for(let i=0;i<a.length;i++){
    if(seen.has(t-a[i])) return [seen.get(t-a[i]),i]
    seen.set(a[i],i)
  }
  return []
}
```

**Follow-up questions** #050 در آرایهٔ دارای اعداد منفی تعداد زیرآرایه‌های با جمع k چقدر است؟ · #344 چطور Three Sum را بدون جواب تکراری حل کنیم؟

**کلیدواژه‌ها** hash map complement دو عدد مجموع هدف دو اشاره گر

## 045. How do you find the longest substring without repeating characters?

طول بلندترین زیررشتهٔ بدون تکرار را بیابید.

> برای Longest Substring بدون تکرار از Sliding Window متغیر استفاده می‌کنم. در Map آخرین موقعیت دیده‌شدن هر نویسه را نگه می‌دارم و اندیس راست را به ازای هر نویسه یک گام جلو می‌برم. اگر نویسه در پنجره تکرار شود، left را برابر Max(left, previousIndex+1) می‌گذارم تا هرگز عقب نرود. سپس طول پنجره right-left+1 و بهترین جواب را به‌روز می‌کنم. زمان مورد انتظار O(n) و فضا O(k) برای k نویسه متمایز است. در JavaScript شمارش Code Point با for…of و شمارش UTF-16 یا Grapheme Cluster یکسان نیست؛ قرارداد طول رشته را مشخص می‌کنم.

**Example** در abba با دیدن b دوم، left از صفر به ۲ می‌رود. دیدن a آخر نباید left را به ۱ برگرداند، پس جواب ۲ باقی می‌ماند.

```js
function longest(s){
  const last=new Map()
  let l=0,r=0,best=0
  for(const c of s){
    l=Math.max(l,(last.get(c)??-1)+1)
    last.set(c,r)
    best=Math.max(best,r-l+1)
    r++
  }
  return best
}
```

**Follow-up questions** #357 چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟ · #355 چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟

**کلیدواژه‌ها** sliding window longest substring پنجره لغزان رشته یکتا

## 046. When should you use BFS, DFS or Dijkstra’s algorithm?

فرق BFS و DFS و Dijkstra در مسیر‌یابی چیست؟

> BFS با صف FIFO از مبدأ لایه‌به‌لایه پیش می‌رود و در Graph بدون وزن یا با وزن یکسان، کوتاه‌ترین مسیر بر اساس تعداد یال را پیدا می‌کند. DFS با پشته یا Recursion تا عمق یک مسیر می‌رود و برای پیمایش مؤلفه، تشخیص چرخه و ساخت ترتیب Topological کاربرد دارد، اما اولین مسیر یافته‌شده الزاماً کوتاه‌ترین نیست. Dijkstra برای وزن‌های نامنفی، گره با کمترین فاصله موقت را از Min Heap انتخاب و یال‌های خروجی را Relax می‌کند. با Adjacency List، زمان BFS و DFS برابر O(V+E) و فضای کمکی O(V) است؛ Dijkstra با Heap دودویی معمولاً O((V+E) log V) است. برای یال منفی از Bellman-Ford یا الگوریتم مناسب استفاده می‌کنم. در نسخه Heap با Lazy Insertion مانند کد نمونه، تعداد Entryهای معوق می‌تواند O(E) باشد و در گراف ساده زمان O((V+E) log V) باقی می‌ماند.

**Example** از A به C یال مستقیم با هزینه 10 و مسیر A→B→C با هزینه 2+2 وجود دارد. BFS مسیر یک‌یالی را می‌دهد، ولی Dijkstra مسیر هزینه 4 را انتخاب می‌کند. کد Heap مورد استفاده در سؤال #040 تعریف شده است.

```js
function bfsDistances(graph, start) {
  const dist = Array(graph.length).fill(Infinity);
  if (start < 0 || start >= graph.length) return dist;
  const queue = [start];
  dist[start] = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const v of graph[u]) {
      if (dist[v] !== Infinity) continue;
      dist[v] = dist[u] + 1;
      queue.push(v);
    }
  }
  return dist;
}

function dfsOrder(graph, start) {
  if (start < 0 || start >= graph.length) return [];
  const visited = new Set([start]), stack = [start], result = [];
  while (stack.length) {
    const u = stack.pop();
    result.push(u);
    for (let i = graph[u].length - 1; i >= 0; i--) {
      const v = graph[u][i];
      if (!visited.has(v)) {
        visited.add(v);
        stack.push(v);
      }
    }
  }
  return result;
}

// Uses AlgoHeap from question #040. Edges are [destination, non-negative weight].
function dijkstraDistances(graph, start) {
  const dist = Array(graph.length).fill(Infinity);
  if (start < 0 || start >= graph.length) return dist;
  const heap = new AlgoHeap((a, b) => a[0] - b[0]);
  dist[start] = 0;
  heap.push([0, start]);
  while (heap.size) {
    const [d, u] = heap.pop();
    if (d !== dist[u]) continue;
    for (const [v, w] of graph[u]) {
      if (w < 0) throw new RangeError("Dijkstra requires non-negative weights");
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }
  return dist;
}
```

**Follow-up questions** #047 ترتیب اجرای کارها با وابستگی و تشخیص چرخه چطور است؟ · #381 چطور تعداد جزیره‌ها را در یک ماتریس بشماریم؟

**کلیدواژه‌ها** graph shortest path گراف کوتاه ترین مسیر دایکسترا صف پشته

## 047. How do you order dependent jobs and detect cycles?

ترتیب اجرای کارها با وابستگی و تشخیص چرخه چطور است؟

> برای ترتیب اجرای Jobهای وابسته، هر Job را Vertex و هر وابستگی پیش‌نیاز→کار وابسته را Edge جهت‌دار در نظر می‌گیرم. الگوریتم Kahn ابتدا In-degree همه گره‌ها را محاسبه می‌کند و کارهای با In-degree صفر را در Queue قرار می‌دهد. با خارج شدن هر کار، In-degree همسایه‌های خروجی را کم می‌کنم و هر گره‌ای که صفر شود آماده اجراست. اگر تعداد گره‌های پردازش‌شده کمتر از کل گراف باشد، چرخه یا وابستگی حلقوی وجود دارد و ترتیب معتبر کامل نداریم. زمان O(V+E) و فضای کمکی O(V) با فرض موجود بودن لیست مجاورت است. در Executor واقعی، پایان موفق پیش‌نیاز و محدودیت Concurrency را علاوه بر ترتیب نظری لحاظ می‌کنم.

**Example** build باید قبل از test و lint انجام شود و deploy بعد از هر دو. Kahn ابتدا build، سپس test و lint آماده و در پایان deploy را می‌سازد.

```js
function topologicalOrder(vertexCount, edges) {
  const graph = Array.from({ length: vertexCount }, () => []);
  const indegree = Array(vertexCount).fill(0);
  for (const [from, to] of edges) {
    graph[from].push(to);
    indegree[to]++;
  }
  const queue = [];
  for (let i = 0; i < vertexCount; i++) {
    if (indegree[i] === 0) queue.push(i);
  }
  const result = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    result.push(u);
    for (const v of graph[u]) {
      if (--indegree[v] === 0) queue.push(v);
    }
  }
  return result.length === vertexCount ? result : null;
}
```

**Follow-up questions** #382 چطور گراف دارای چرخه را کپی کنیم؟ · #383 چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟

**کلیدواژه‌ها** topological sort kahn DAG dependency cycle ترتیب وابستگی

## 048. Why can a greedy algorithm fail for coin change?

چرا روش حریصانه همیشه کمترین تعداد سکه را نمی‌دهد؟

> Greedy در هر مرحله بهترین انتخاب محلی مثل بزرگ‌ترین سکه قابل استفاده را انتخاب می‌کند. این تصمیم در همه مجموعه سکه‌ها Optimal Substructure سازگار با Greedy ندارد. برای حل دقیق از DP یک‌بعدی استفاده می‌کنم؛ dp[a] کمترین تعداد سکه برای مبلغ a است، dp[0]=0 و بقیه Infinity. برای هر مبلغ و سکه مثبت c که c<=a باشد، dp[a] را با dp[a−c]+1 مقایسه می‌کنم. اگر dp[A] نامتناهی بماند مبلغ قابل تشکیل نیست. با k نوع سکه و مبلغ A، زمان O(Ak) و فضای O(A) است. فرض سکه‌ها مثبت و نامحدود است؛ در حالت تعداد محدود مسئله متفاوت می‌شود.

**Example** برای سکه‌های 1،3،4 و مبلغ 6، Greedy نتیجه 4+1+1 یعنی سه سکه را می‌دهد، ولی DP با 3+3 دو سکه را پیدا می‌کند.

```js
function coins(values,A){
  const dp=Array(A+1).fill(Infinity)
  dp[0]=0
  for(let a=1;a<=A;a++) for(const c of values)
    if(c<=a) dp[a]=Math.min(dp[a],dp[a-c]+1)
  return Number.isFinite(dp[A])?dp[A]:-1
}
```

**Follow-up questions** #391 چطور بررسی کنیم دو رشته Anagram هستند؟ · #392 الگوریتم KMP چطور از پیمایش دوباره متن جلوگیری می‌کند؟

**کلیدواژه‌ها** dynamic programming greedy coin change برنامه نویسی پویا حریصانه

## 049. How do you implement an LRU cache with fast reads and writes?

کش LRU با get و put سریع چگونه ساخته می‌شود؟

> LRU Cache کلیدهایی را که اخیراً استفاده شده‌اند نگه می‌دارد و هنگام پر شدن، کم‌اخیراً‌استفاده‌شده را حذف می‌کند. برای Lookup مورد انتظار O(1) از HashMap کلید به گره و برای تغییر ترتیب O(1) از Doubly Linked List استفاده می‌کنم. get گره موجود را به سمت MRU منتقل می‌کند، put کلید موجود را به‌روز و تازه می‌کند و برای درج جدید در ظرفیت پر، گره LRU هم از List و هم Map حذف می‌شود. با Sentinel nodeها مرزهای حذف ساده‌تر می‌شوند. فضای O(capacity) است. در JS می‌توان از ترتیب درج Map همراه delete/set نیز استفاده کرد، ولی باید Stored undefined از نبود کلید و ظرفیت صفر تفکیک شوند.

**Example** ظرفیت ۲ با A و B پر شده است. get(A) ترتیب را B سپس A می‌کند. put(C) کلید B را حذف می‌کند. در ظرفیت صفر هیچ Key نگه‌داشته نمی‌شود.

```js
class AlgorithmLRU {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 0) {
      throw new RangeError("Invalid capacity");
    }
    this.capacity = capacity;
    this.entries = new Map(); // oldest insertion = least recently used
  }

  get(key) {
    if (!this.entries.has(key)) return undefined;
    const value = this.entries.get(key);
    this.entries.delete(key);
    this.entries.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.capacity === 0) return;
    this.entries.delete(key);
    this.entries.set(key, value);
    if (this.entries.size > this.capacity) {
      const oldest = this.entries.keys().next().value;
      this.entries.delete(oldest);
    }
  }
}
```

**Follow-up questions** #369 چطور لیست پیوندی یک‌طرفه را با حلقه معکوس کنیم؟ · #370 چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟

**کلیدواژه‌ها** least recently used linked list map eviction حذف قدیمی

## 050. How do you count subarrays with sum k when values can be negative?

در آرایهٔ دارای اعداد منفی تعداد زیرآرایه‌های با جمع k چقدر است؟

> اگر P[i] جمع پیشوند تا پیش از اندیس i باشد، جمع زیرآرایه [l,r) برابر P[r]−P[l] است. برای هر Prefix Sum جدید s، تعداد Prefixهای قبلی با مقدار s−k تعداد زیرآرایه‌هایی را می‌دهد که همین‌جا پایان می‌یابند و جمع k دارند. Frequency Map را با جمع صفر و شمارش یک مقداردهی می‌کنم تا زیرآرایه‌هایی از ابتدای آرایه حساب شوند. ابتدا تعداد جواب‌ها را اضافه و سپس Prefix فعلی را ثبت می‌کنم تا زیرآرایه خالی اشتباهاً حساب نشود. این روش عدد منفی و صفر را هم پشتیبانی می‌کند؛ چون در حضور عدد منفی Sliding Window معمولی Monotonic نیست. زمان مورد انتظار O(n) و فضای O(n) است.

**Example** در [1,-1,1] و k=1، سه زیرآرایه [1] اول، [1] آخر و کل [1,-1,1] وجود دارد. Map فراوانی Prefixها هر سه را محاسبه می‌کند.

```js
function countSum(a,k){
  const freq=new Map([[0,1]])
  let s=0,count=0
  for(const x of a){
    s+=x
    count+=freq.get(s-k)??0
    freq.set(s,(freq.get(s)??0)+1)
  }
  return count
}
```

**Follow-up questions** #044 مسئلهٔ Two Sum با عدد تکراری را حل کنید. · #344 چطور Three Sum را بدون جواب تکراری حل کنیم؟

**کلیدواژه‌ها** prefix sum subarray sum k مجموع پیشوندی زیر آرایه

## 154. Why can sorted search results skip or repeat items between pages?

در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟

> وقتی Pagination براساس Sort Key غیر یکتا، مانند قیمت یا Score، انجام شود ترتیب آیتم‌های مساوی ممکن است بین درخواست‌ها تغییر کند. برای ترتیب Total Order یک Tie-breaker یکتا مانند id اضافه می‌کنم و Cursor را با تمام مقادیر Sort آخرین آیتم می‌سازم. در Cursor/Keyset Pagination صفحه بعد با مقایسه ترتیب ترکیبی از همان موقعیت ادامه می‌یابد، برخلاف Offset که Insert/Delete قبل از صفحه می‌تواند جابه‌جایی ایجاد کند. اگر داده یا Score بین صفحات تغییر کند، ترتیب یکتا به‌تنهایی Snapshot ثابت ایجاد نمی‌کند؛ در Elasticsearch برای سازگاری نتیجه از Point-in-Time و search_after مطابق قرارداد استفاده می‌کنم. Query و Sort باید در صفحات ثابت باشند و اگر PIT استفاده می‌شود، شناسه تازه PIT و همه Sort Valueهای برگشتی از جمله Tie-breaker خودکار _shard_doc را در درخواست بعدی رعایت می‌کنم. Index روی کلیدهای Sort و نگه‌داشتن نسخه Cursor در طراحی مهم است.

**Example** ترتیب (price,id) برابر (100,7)، (100,9)، (120,2) است. پس از (100,7)، شرط price>100 کالای 9 را از دست می‌دهد؛ Cursor شامل 100 و 7 آن را در صفحه بعد نگه می‌دارد.

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #331 چطور یک میلیون عدد صحیح بین صفر و صد را مرتب کنیم؟

**کلیدواژه‌ها** elasticsearch مرتب سازی آرایه توی سرچ search after tie breaker sort pagination

## 321. How do you find the insertion position in a sorted array?

چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

> این مسئله همان Lower Bound است؛ اولین اندیسی که مقدارش بزرگ‌تر یا مساوی هدف باشد. روی Array مرتب بازه نیمه‌باز [left,right) با right=n نگه می‌دارم. اگر a[mid]<x باشد، همه عناصر تا mid قطعاً کوچک‌ترند و left=mid+1. در غیر این صورت mid می‌تواند اولین محل معتبر باشد، پس right=mid. هنگام برابر شدن دو مرز، اندیس Lower Bound به دست می‌آید. اگر هدف تکراری باشد، اولین تکرار انتخاب می‌شود و اگر از همه بزرگ‌تر باشد، n محل درج است. یافتن محل O(log n) و فضای O(1) دارد، اما درج واقعی در Array و جابه‌جایی عناصر می‌تواند O(n) باشد.

**Example** در [1,3,5] محل درج 4 اندیس 2 است. برای هدف 6 اندیس 3 و برای Array خالی اندیس صفر برمی‌گردد.

```js
function insertAt(a,x){
  let l=0,r=a.length
  while(l<r){
    const m=Math.floor((l+r)/2)
    if(a[m]<x) l=m+1
    else r=m
  }
  return l
}
```

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #033 جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.

## 322. How do you find the last value below a threshold?

چطور آخرین مقدار کوچک‌تر از یک آستانه را پیدا کنیم؟

> برای پیدا کردن آخرین مقدار اکیداً کوچک‌تر از x ابتدا Lower Bound را می‌گیرم که اولین اندیس دارای مقدار حداقل x است. هر اندیس قبل از آن کوچک‌تر از x و هر اندیس بعد از آن بزرگ‌تر یا مساوی است. بنابراین اندیس Lower Bound−1 پاسخ است؛ اگر منفی شود هیچ مقدار واجد شرایط وجود ندارد. اگر شرط کوچک‌تر یا مساوی بود باید یک خانه قبل از Upper Bound می‌گرفتم. روی Array مرتب، زمان O(log n) و فضای O(1) است و تکرارهای هدف مشکلی ایجاد نمی‌کنند.

**Example** در [2,4,4,7] برای حد 4، Lower Bound اندیس 1 است؛ جواب اندیس 0 و مقدار 2 است. برای حد 2 نتیجه -1 خواهد بود.

**Follow-up questions** #036 اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟ · #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

## 323. How do you search a row-major sorted matrix?

چطور در ماتریسی که با خواندن سطرها یک آرایه مرتب می‌سازد جست‌وجو کنیم؟

> اگر هر سطر مرتب باشد و اولین مقدار هر سطر از آخرین مقدار سطر قبل بزرگ‌تر یا مساوی باشد، کل ماتریس m×n را می‌توان مانند Array مرتب طول m*n در نظر گرفت. بدون ساخت Array جدید، روی اندیس مجازی p جست‌وجوی دودویی انجام می‌دهم و سطر را floor(p/n) و ستون را p%n حساب می‌کنم. با مقایسه آن مقدار بازه را نصف می‌کنم. زمان O(log(mn)) و فضای O(1) است. برای ماتریس خالی یا سطر خالی پاسخ false است. اگر فقط سطرها و ستون‌ها مستقل مرتب باشند اما ترتیب کلی Row-major برقرار نباشد، این روش معتبر نیست.

**Example** در [[1,3,5],[7,9,11]] با سه ستون، اندیس مجازی 4 به سطر 1 و ستون 1 یعنی عدد 9 اشاره می‌کند.

```js
function searchRowMajor(matrix, target) {
  const m = matrix.length;
  const n = matrix[0]?.length ?? 0;
  if (!m || !n) return false;
  let l = 0, r = m * n - 1;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const value = matrix[Math.floor(mid / n)][mid % n];
    if (value === target) return true;
    if (value < target) l = mid + 1;
    else r = mid - 1;
  }
  return false;
}
```

**Follow-up questions** #324 چطور در ماتریس با سطرها و ستون‌های مرتب جست‌وجو کنیم؟ · #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

## 324. How do you search a matrix with sorted rows and columns?

چطور در ماتریس با سطرها و ستون‌های مرتب جست‌وجو کنیم؟

> اگر هر سطر و هر ستون جداگانه صعودی باشند، از گوشه بالا-راست Matrix شروع می‌کنم. وقتی مقدار فعلی بزرگ‌تر از هدف باشد تمام عناصر پایین همان ستون هم بزرگ‌تر یا مساوی‌اند، پس ستون را حذف و به چپ حرکت می‌کنم. وقتی مقدار کوچک‌تر باشد تمام عناصر چپ همان سطر کوچک‌تر یا مساوی‌اند، پس سطر را حذف و به پایین می‌روم. در هر گام یک سطر یا ستون کنار می‌رود و زمان O(m+n) و فضای O(1) است. برای Matrix خالی پاسخ false است و وجود عناصر مساوی اثری بر منطقی بودن حذف ندارد.

**Example** در [[1,4],[2,5]] برای هدف 2، از 4 به چپ یعنی 1 می‌روم و سپس پایین به 2 می‌رسم.

```js
function searchSortedRowsCols(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;
  let r = 0, c = matrix[0].length - 1;
  while (r < matrix.length && c >= 0) {
    const value = matrix[r][c];
    if (value === target) return true;
    if (value > target) c--;
    else r++;
  }
  return false;
}
```

**Follow-up questions** #323 چطور در ماتریسی که با خواندن سطرها یک آرایه مرتب می‌سازد جست‌وجو کنیم؟ · #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

## 325. How do you find the minimum in a rotated array?

چطور کوچک‌ترین عدد آرایه مرتب چرخیده را پیدا کنیم؟

> در Array صعودی چرخیده با عناصر یکتا، کوچک‌ترین عنصر همان نقطه Pivot است. بازه بسته [left,right] را نگه می‌دارم و a[mid] را با a[right] مقایسه می‌کنم. اگر وسط بزرگ‌تر از انتهای راست باشد، گسست و کمینه حتماً بعد از mid قرار دارد، پس left=mid+1. در غیراین صورت کمینه می‌تواند خود mid یا قبل از آن باشد و right=mid می‌شود. وقتی مرزها به هم رسیدند a[left] کمینه است. زمان O(log n)، فضای O(1) و برای Array خالی باید قرارداد undefined یا Error تعریف شود. در حضور عناصر تکراری مبهم، ممکن است نیاز به right-- باشد و بدترین حالت O(n) شود.

**Example** در [4,5,1,2,3] کمینه 1 در اندیس 2 است. اگر Array [1,2,3] اصلاً نچرخیده باشد، الگوریتم به اندیس صفر می‌رسد.

```js
function minRotated(a){
  let l=0,r=a.length-1
  while(l<r){
    const m=Math.floor((l+r)/2)
    if(a[m]>a[r]) l=m+1
    else r=m
  }
  return a[l]
}
```

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

## 326. How do you find a peak in logarithmic time?

چطور یک قله آرایه را در زمان لگاریتمی پیدا کنیم؟

> Peak عنصری است که از همسایه‌های موجودش بزرگ‌تر باشد و مرزها را می‌توان با مقدار منفی بی‌نهایت مدل کرد. با فرض نبود دو عنصر مجاور برابر، a[mid] و a[mid+1] را مقایسه می‌کنم. اگر شیب صعودی باشد، حداقل یک Peak در نیمه راست وجود دارد؛ در غیر این صورت نیمه چپ شامل mid را نگه می‌دارم. با چسبیدن دو مرز یک اندیس Peak پیدا می‌شود. زمان O(log n) و فضای O(1) است. اگر Plateau یا تساوی مجاور مجاز باشد، باید تعریف Peak غیر اکید یا روش متفاوتی را تعیین کنم؛ آرایه خالی هم Peak ندارد.

**Example** در [1,3,2,4] هر دو اندیس 1 و 3 Peak معتبرند. Binary Search می‌تواند یکی را پیدا کند و الزاماً بزرگ‌ترین مقدار کل آرایه را پیدا نمی‌کند.

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #036 اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

## 327. How do you compute integer square root?

چطور جذر صحیح یک عدد را حساب کنیم؟

> Integer Square Root عدد صحیح بزرگ‌تر یا مساوی صفر n یعنی بزرگ‌ترین عدد صحیح x است که x²<=n. چون شرط برقرار بودن مربع به‌صورت Monotonic از true به false تغییر می‌کند، روی بازه [0,n] Binary Search انجام می‌دهم. اگر mid² مجاز باشد آن را Candidate می‌گیرم و به راست می‌روم؛ در غیر این صورت به چپ. برای جلوگیری از Overflow در زبان‌های عدد صحیح یا محدودیت Precision، برای mid>0 شرط mid <= floor(n/mid) را به کار می‌برم. زمان O(log n) و فضای O(1) است. n منفی یا غیرصحیح خارج از قرارداد است؛ برای اعداد بزرگ در JS از BigInt استفاده می‌کنم.

**Example** برای 26، 5²=25 معتبر و 6²=36 نامعتبر است، پس جذر صحیح 5 است؛ برای صفر جواب صفر خواهد بود.

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #036 اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

## 328. How do you minimize shipping capacity for D days?

چطور حداقل ظرفیت حمل بار برای تحویل در D روز را پیدا کنیم؟

> ظرفیت حمل باید حداقل سنگین‌ترین بسته باشد و حداکثر مجموع همه وزن‌ها همیشه کافی است. برای هر ظرفیت Candidate، با Greedy بسته‌ها را به ترتیب ورودی در روز جاری قرار می‌دهم و وقتی افزودن بسته بعدی از ظرفیت عبور کند، روز جدید آغاز می‌کنم. اگر تعداد روزهای لازم حداکثر D باشد، ظرفیت feasible است و تمام ظرفیت‌های بزرگ‌تر هم feasible هستند. روی بازه max(weights) تا sum(weights) با Binary Search کمترین ظرفیت قابل قبول را پیدا می‌کنم. هر بررسی O(n)، زمان کل O(n log(sum−max+1)) و فضای O(1) است. D باید مثبت و وزن‌ها غیرمنفی یا مثبت طبق قرارداد باشند.

**Example** برای [1,2,3,4] و D=2، ظرفیت 5 به سه روز نیاز دارد ولی ظرفیت 6 دو گروه [1,2,3] و [4] را می‌سازد؛ جواب 6 است.

**Follow-up questions** #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید. · #036 اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

## 329. How do you find the median of two sorted arrays without merging?

چطور میانه دو آرایه مرتب را بدون ادغام پیدا کنیم؟

> دو Array مرتب A و B با اندازه‌های m و n را بدون Merge می‌توان با Binary Search روی Array کوتاه‌تر به دو نیمه مناسب تقسیم کرد. محل برش i در A را انتخاب و j را طوری تعیین می‌کنم که نیمه چپ در مجموع ceil((m+n)/2) عضو داشته باشد. برش معتبر است اگر بیشینه بخش چپ هر Array از کمینه بخش راست دیگری بیشتر نباشد. اگر ALeft> BRight، i باید کم شود؛ اگر BLeft>ARight، i باید زیاد شود. برای مرزهای خالی از منفی یا مثبت بی‌نهایت استفاده می‌کنم. در تعداد فرد، بیشینه چپ میانه و در زوج میانگین بیشینه چپ و کمینه راست است. زمان O(log(min(m,n)+1)) و فضای O(1) است؛ هر دو Array خالی نامعتبرند.

**Example** برای [1,3] و [2,4]، برش چپ شامل 1 و 2 و راست شامل 3 و 4 است. میانه (2+3)/2 یعنی 2.5 است.

```js
function medianSortedArrays(a, b) {
  if (a.length > b.length) return medianSortedArrays(b, a);
  const m = a.length, n = b.length;
  if (m + n === 0) return null;
  const half = Math.floor((m + n + 1) / 2);
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2), j = half - i;
    const al = i === 0 ? -Infinity : a[i - 1];
    const ar = i === m ? Infinity : a[i];
    const bl = j === 0 ? -Infinity : b[j - 1];
    const br = j === n ? Infinity : b[j];
    if (al > br) hi = i - 1;
    else if (bl > ar) lo = i + 1;
    else {
      const leftMax = Math.max(al, bl);
      return (m + n) % 2 ? leftMax : (leftMax + Math.min(ar, br)) / 2;
    }
  }
  return null; // Input must be sorted.
}
```

**Follow-up questions** #321 چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟ · #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

## 330. Why can binary search loop forever?

چرا Binary Search ممکن است وارد حلقه بی‌پایان شود؟

> Binary Search زمانی وارد حلقه بی‌پایان می‌شود که Update مرزها امکان حذف هیچ اندیسی را فراهم نکند. مثلاً در بازه بسته با left=0 و right=1، mid به پایین گرد می‌شود و برابر صفر است. اگر در شاخه حذف سمت چپ، left=mid قرار دهم، بازه همان [0,1] باقی می‌ماند. برای هر الگوی بازه، ناوردا و شرط پایان را مشخص می‌کنم؛ در جست‌وجوی بسته، mid پس از رد شدن با mid+1 یا mid−1 حذف می‌شود. در بازه نیمه‌باز Lower Bound، right=mid معتبر است چون mid هنوز Candidate است و left<right. تست Array خالی، تک‌عضوی، دوعضوی و هدف ناموجود خطا را سریع آشکار می‌کند.

**Example** با Array [2,4] و هدف 4، mid=0 است. left=mid حلقه را متوقف نمی‌کند، ولی left=mid+1 در دور بعد اندیس 1 را بررسی می‌کند.

**Follow-up questions** #033 جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید. · #039 در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

## 331. How do you sort a million integers between 0 and 100?

چطور یک میلیون عدد صحیح بین صفر و صد را مرتب کنیم؟

> وقتی اعداد صحیح محدود به 0 تا 100 هستند، Counting Sort به جای مقایسه جفت عناصر یک Array فراوانی با ۱۰۱ خانه می‌سازد. یک بار ورودی را پیمایش می‌کنم و برای هر مقدار شمارنده مربوطه را افزایش می‌دهم. سپس از صفر تا صد هر عدد را به تعداد فراوانی‌اش در خروجی می‌نویسم. زمان O(n+k) و فضای شمارنده O(k) است که k اندازه دامنه است؛ اگر Array خروجی جدا بسازم O(n) فضای خروجی هم دارد. برای اعداد منفی می‌توان Offset داشت، ولی اگر دامنه بسیار بزرگ و پراکنده باشد Counting Sort مناسب نیست. برای پایداری مرتب‌سازی Objectها بر اساس کلید، Prefix Count و Output جدا لازم است.

**Example** ورودی [3,1,3] فراوانی 1 را یک و 3 را دو می‌کند. با خواندن فراوانی به ترتیب، خروجی [1,3,3] می‌شود.

```js
function countingSort(a){
  const freq=Array(101).fill(0), out=[]
  for(const x of a) freq[x]++
  for(let x=0;x<=100;x++)
    for(let j=0;j<freq[x];j++) out.push(x)
  return out
}
```

**Follow-up questions** #333 با یک گیگابایت RAM چطور فایل صد گیگابایتی را مرتب کنیم؟ · #154 در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟

## 332. When is radix sort efficient?

Radix Sort چه زمانی به‌صرفه است؟

> Radix Sort کلیدهای چندرقمی را با چند مرحله مرتب‌سازی بر اساس یک رقم یا گروهی از بیت‌ها مرتب می‌کند. در LSD Radix Sort از کم‌ارزش‌ترین رقم شروع و در هر مرحله از الگوریتم پایدار مثل Counting Sort استفاده می‌کنم تا ترتیب رقم‌های قبلی حفظ شود. برای n عنصر، d مرحله و مبنای b، زمان O(d(n+b)) و حافظه معمول O(n+b) است. اگر d و b کوچک یا ثابت باشند می‌تواند از مقایسه‌ای سریع‌تر باشد. اعداد منفی، طول متفاوت رشته و دامنه بیت‌ها باید به‌درستی مدل شوند؛ خروجی مرحله‌ای که پایدار نباشد می‌تواند غلط شود.

**Example** برای [21,12,11] مرتب‌سازی پایدار بر اساس یکان، ترتیب [21,11,12] و بر اساس دهگان نتیجه [11,12,21] را می‌دهد.

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

## 333. How do you sort a 100 GB file with 1 GB RAM?

با یک گیگابایت RAM چطور فایل صد گیگابایتی را مرتب کنیم؟

> برای فایل 100GB با RAM یک گیگ، از External Merge Sort استفاده می‌کنم. ورودی را به Runهایی تقسیم می‌کنم که در حافظه با احتساب سربار داده و بافر جا شوند، هر Run را مرتب و روی Disk می‌نویسم. سپس چند Run را با Stream، Buffer محدود و Min Heap شامل کوچک‌ترین عنصر جلوی هر فایل ادغام می‌کنم. هنگام خروج کمینه، فقط عنصر بعدی همان فایل را می‌خوانم. هزینه CPU ادغام O(N log k) در هر مرحله و تعداد دور I/O به تعداد Run و Fan-in k وابسته است. فضای Disk موقت، File Descriptor، Backpressure، Record خراب و Cleanup شکست را هم مدیریت می‌کنم. لازم نیست هیچ مرحله همه فایل را در RAM داشته باشد.

**Example** اگر 100 Run یک‌گیگابایتی داشتیم و حداکثر 10 فایل را هم‌زمان Merge کنیم، ابتدا 10 Run جدید و سپس فایل نهایی ساخته می‌شود. در عمل اندازه Run از RAM قابل استفاده کوچک‌تر است.

**Follow-up questions** #331 چطور یک میلیون عدد صحیح بین صفر و صد را مرتب کنیم؟ · #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

## 334. How do you merge k sorted linked lists?

چطور k لیست پیوندی مرتب را با هم ادغام کنیم؟

> برای Merge کردن k Linked List مرتب، سر هر لیست غیرخالی را به همراه مقدار و هویت لیست در Min Heap قرار می‌دهم. هر بار کمترین گره را خارج و به انتهای نتیجه متصل می‌کنم. اگر آن گره next داشته باشد، next همان لیست را وارد Heap می‌کنم. چون Heap همیشه کوچک‌ترین نامزد از هر List باقی‌مانده را دارد، خروجی مرتب می‌ماند. اگر مجموع عناصر N باشد، زمان O(N log(k+1)) و فضای کمکی O(k) است؛ در صورت ساخت Node جدید خروجی O(N) نیز دارد. برای لیست خالی، k=0 و مقادیر مساوی قرارداد مناسب نگه می‌دارم.

**Example** از [1,7] و [2,3] و [4] ابتدا 1 خارج و 7 جایگزین می‌شود؛ سپس 2،3،4 و7، پس خروجی [1,2,3,4,7] است.

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #154 در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟

## 335. How do you sort an array displaced by at most k positions?

چطور آرایه‌ای که عنصرهایش حداکثر k خانه جابه‌جا شده‌اند مرتب کنیم؟

> اگر هر عنصر در ترتیب مرتب حداکثر k خانه از جای فعلی فاصله داشته باشد، کمترین عنصر باقی‌مانده باید در میان حداکثر k+1 نامزد جلویی باشد. ابتدا k+1 عنصر را در Min Heap قرار می‌دهم، سپس ریشه را به خروجی می‌فرستم و عنصر بعدی Array را وارد می‌کنم. پس از اتمام ورودی Heap را تخلیه می‌کنم. هزینه هر جابه‌جایی O(log(k+1)) و زمان کل O(n log(k+1)) برای k مثبت است؛ فضای O(min(n,k+1)). برای k=0 آرایه از قبل مرتب است و اگر فرض فاصله معتبر نباشد باید Sort کامل انجام شود.

**Example** در [2,1,4,3] با k=1، ابتدا Heap شامل 2 و 1 است؛ 1 خارج می‌شود، 4 وارد و سپس 2 خارج می‌شود، تا خروجی [1,2,3,4] ساخته شود.

**Follow-up questions** #042 Quick Sort را بدون sort پیاده کنید. · #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

## 336. How do you sort zeros, ones and twos in place?

چطور آرایه صفر و یک و دو را درجا مرتب کنیم؟

> Dutch National Flag Algorithm برای Array شامل فقط 0،1،2، سه مرز low، mid و high دارد. قبل از low صفرها، بین low و mid−1 یک‌ها، بعد از high دوها و بخش mid تا high هنوز ناشناخته است. اگر a[mid]=0 باشد، با low عوض می‌کنم و هر دو را جلو می‌برم. اگر 1 باشد فقط mid جلو می‌رود. اگر 2 باشد با high عوض و high کم می‌شود؛ mid را جلو نمی‌برم چون عنصر تازه هنوز بررسی نشده. زمان O(n) و فضای O(1) است و الگوریتم In-place است، اما پایدار نیست. سایر مقدارها خارج از قرارداد ورودی‌اند.

**Example** در [2,0,2,1] ابتدا 2 را با 1 انتها عوض می‌کنم، سپس 1 را بررسی می‌کنم؛ نتیجه [0,1,2,2] است.

```js
function colors(a){
  let l=0,i=0,r=a.length-1
  while(i<=r){
    if(a[i]===0){ [a[l],a[i]]=[a[i],a[l]]; l++; i++ }
    else if(a[i]===2){ [a[i],a[r]]=[a[r],a[i]]; r-- }
    else i++
  }
  return a
}
```

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

## 337. Why is building a binary heap linear?

چرا ساخت Heap دودویی زمان O(n) می‌خواهد؟

> ساخت Binary Heap با افزودن تک‌تک عناصر و Sift-up ممکن است O(n log n) زمان بگیرد، اما Heapify پایین‌به‌بالا از آخرین Node غیر برگ شروع می‌شود و هر Node را با توجه به زیردرختش Sift-down می‌کند. هزینه Sift-down هر Node حداکثر ارتفاع آن است و بیشتر Nodeها نزدیک برگ‌اند. تعداد Nodeهای با ارتفاع h حداکثر متناسب با n/2^(h+1) است؛ مجموع n×h/2^h محدود و O(n) می‌شود. نسخه In-place روی Array فضای O(1) اضافه دارد. اگر عناصر Stream باشند و همه هم‌زمان در اختیار نباشند، درج تدریجی همچنان لازم است.

**Example** در Heap کامل ۱۵ عضوی، ۸ برگ نیازی به Sift-down ندارند و ۴ والد فقط یک سطح حرکت می‌کنند؛ فقط ریشه ممکن است سه سطح حرکت کند.

**Follow-up questions** #154 در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟ · #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

## 338. How do you select the kth largest without sorting all values?

چطور kامین عدد بزرگ را بدون مرتب‌سازی کامل پیدا کنیم؟

> Quickselect رتبه kام بزرگ را در ترتیب صعودی به اندیس n−k تبدیل می‌کند. Pivot تصادفی انتخاب و Array را به سه ناحیه کوچک‌تر، مساوی و بزرگ‌تر Partition می‌کنم تا تکرارها نیز درست مدیریت شوند. اگر رتبه هدف در گروه مساوی باشد جواب Pivot است، وگرنه فقط همان نیمه دارای رتبه را ادامه می‌دهم. برخلاف Quick Sort، شاخه دیگر را مرتب نمی‌کنم. زمان مورد انتظار O(n)، بدترین O(n²) و در نسخه In-place حلقه‌ای فضای O(1) اضافه است. اگر ورودی Stream یا حافظه محدود باشد Min Heap اندازه k با زمان O(n log(k+1)) مناسب است. k باید در بازه 1 تا n باشد.

**Example** در [7,3,7,1] برای k=2، رتبه صعودی 2 است و جواب 7 می‌شود؛ اگر kامین مقدار متمایز خواسته شود باید ابتدا Duplicateها را طبق قرارداد حذف کرد.

```js
function kthLargest(a, k) {
  if (!Number.isInteger(k) || k < 1 || k > a.length) {
    throw new RangeError("Invalid k");
  }
  const target = a.length - k;
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const p = a[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (a[i] < p) {
        [a[lt], a[i]] = [a[i], a[lt]];
        lt++; i++;
      } else if (a[i] > p) {
        [a[i], a[gt]] = [a[gt], a[i]];
        gt--;
      } else i++;
    }
    if (target < lt) hi = lt - 1;
    else if (target > gt) lo = gt + 1;
    else return p;
  }
}
```

**Follow-up questions** #042 Quick Sort را بدون sort پیاده کنید. · #154 در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟

## 339. How do you count inversions efficiently?

چطور تعداد Inversionهای آرایه را بهینه بشماریم؟

> Inversion زوج اندیس i<j است که a[i]>a[j]. شمارش مستقیم همه زوج‌ها O(n²) است. از Merge Sort استفاده می‌کنم و هنگام ادغام دو بخش مرتب، اگر عنصر راست از عنصر فعلی چپ کوچک‌تر باشد، تمام عناصر باقی‌مانده چپ نیز بزرگ‌ترند و تعدادشان را یکجا به شمارنده اضافه می‌کنم. اگر برابر باشند از چپ برمی‌دارم تا تساوی وارونگی شمرده نشود. شمارش داخلی دو نیمه و وارونگی Cross را با هم جمع می‌کنم. زمان O(n log n)، فضای O(n) و حداکثر شمارش n(n−1)/2 است؛ نوع عددی شمارنده باید قادر به نگهداری آن باشد.

**Example** در [3,1,2] وارونگی‌های (3,1) و (3,2) داریم، بنابراین نتیجه 2 است. عناصر مساوی وارونگی محسوب نمی‌شوند.

**Follow-up questions** #154 در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟ · #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

## 340. Why does a stable sort matter for reports?

چرا پایداری الگوریتم مرتب‌سازی در گزارش‌ها مهم است؟

> Stable Sort تضمین می‌کند اگر دو عنصر از نظر Comparator برابر باشند، ترتیب نسبی آن‌ها از ورودی حفظ شود. این ویژگی در گزارش چندمعیاره اهمیت دارد، چون می‌توان ابتدا بر اساس معیار فرعی مرتب و سپس با الگوریتم پایدار معیار اصلی را اعمال کرد؛ در تساوی معیار اصلی، ترتیب فرعی باقی می‌ماند. Merge Sort معمولاً پایدار ولی Heap Sort و Quick Sort معمولاً ناپایدارند. در JavaScript مرتب‌سازی Array استاندارد پایدار است، با این حال برای Cursor Pagination بهتر است کلید Tie-breaker یکتا را صریح تعریف کنم، چون پایداری فقط ترتیب همان ورودی را حفظ می‌کند.

**Example** دو سفارش با مبلغ ۱۰۰۰ که ابتدا به ترتیب createdAt مرتب شده‌اند، بعد از Sort پایدار مبلغ همچنان ترتیب زمانی سابق را دارند.

**Follow-up questions** #038 ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟ · #037 Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

## 341. How do you move all zeros to the end stably?

چطور صفرهای آرایه را با حفظ ترتیب بقیه عناصر به انتها ببریم؟

> برای انتقال صفرها به انتهای Array بدون تغییر ترتیب عناصر غیرصفر، از یک Write Pointer استفاده می‌کنم. Array را یک بار پیمایش و هر مقدار غیرصفر را در جای Write می‌نویسم و Write را جلو می‌برم. بعد همه اندیس‌های باقی‌مانده را صفر می‌گذارم. این روش Stable است چون عناصر غیرصفر به ترتیب ورودی نوشته می‌شوند و In-place با فضای O(1) کار می‌کند. زمان O(n) است. برای Array دارای مقادیر دیگر در JS، مقایسه صریح x!==0 استفاده می‌کنم تا false یا empty string ناخواسته صفر محسوب نشود.

**Example** در [0,1,0,3,12] ابتدا 1،3،12 را در ابتدای همان Array می‌نویسم و دو خانه پایانی را صفر می‌گذارم: [1,3,12,0,0].

```js
function moveZeros(a){
  let w=0
  for(const x of a) if(x!==0) a[w++]=x
  return a.fill(0,w)
}
```

**Follow-up questions** #342 چطور عناصر تکراری آرایه مرتب را درجا حذف کنیم؟ · #343 چطور آرایه را k خانه به راست بچرخانیم و حافظه اضافی ثابت بماند؟

## 342. How do you remove duplicates from a sorted array in place?

چطور عناصر تکراری آرایه مرتب را درجا حذف کنیم؟

> برای حذف Duplicate از Array مرتب درجا، یک Read Pointer و یک Write Pointer نگه می‌دارم. اولین عنصر اگر موجود باشد معتبر است؛ سپس هرگاه مقدار جدید با آخرین مقدار نوشته‌شده متفاوت باشد، آن را در اندیس Write ثبت و Write را جلو می‌برم. چون موارد تکراری کنار هم قرار دارند، نیازی به Set اضافی نیست. طول منطقی جدید Write است و فقط بخش a[0..Write) معتبر می‌ماند؛ اگر قرارداد بخواهد می‌توان طول Array را هم تغییر داد. زمان O(n) و فضای O(1) است؛ ورودی خالی نتیجه صفر دارد.

**Example** در [1,1,2,2,3]، طول جدید 3 و پیشوند Array برابر [1,2,3] است. محتویات بعد از طول منطقی اهمیتی ندارد.

**Follow-up questions** #343 چطور آرایه را k خانه به راست بچرخانیم و حافظه اضافی ثابت بماند؟ · #344 چطور Three Sum را بدون جواب تکراری حل کنیم؟

## 343. How do you rotate an array right by k with constant space?

چطور آرایه را k خانه به راست بچرخانیم و حافظه اضافی ثابت بماند؟

> برای Rotate Right با k گام، ابتدا k را با اندازه Array نرمال می‌کنم؛ برای n>0، k=((k%n)+n)%n تا مقدارهای بزرگ یا منفی هم طبق قرارداد مدیریت شوند. سپس کل Array را Reverse، بخش اول به طول k را Reverse و بخش باقی‌مانده را Reverse می‌کنم. بازگرداندن جهت داخلی دو بخش، ترتیب عناصر در هر بخش را حفظ می‌کند و k عنصر آخر را به ابتدا می‌آورد. سه Reverse در مجموع O(n) زمان و O(1) فضای اضافه دارند. آرایه خالی نباید وارد محاسبه Modulo شود.

**Example** برای [1,2,3,4,5] و k=2، Reverse کامل [5,4,3,2,1] و سپس Reverse دو بخش نتیجه [4,5,1,2,3] را می‌سازد.

**Follow-up questions** #342 چطور عناصر تکراری آرایه مرتب را درجا حذف کنیم؟ · #349 چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟

## 344. How do you solve Three Sum without duplicates?

چطور Three Sum را بدون جواب تکراری حل کنیم؟

> برای Three Sum با مجموع صفر ابتدا Array را عددی مرتب می‌کنم. یک عنصر a[i] را ثابت می‌کنم و برای بخش بعدی دو اشاره‌گر left و right می‌گذارم. اگر مجموع سه مقدار کمتر از صفر باشد left جلو می‌رود و اگر بیشتر باشد right عقب می‌آید؛ در حالت برابر نتیجه را ثبت می‌کنم و از Duplicateهای سمتین عبور می‌کنم. مقدار ثابت تکراری i را نیز رد می‌کنم تا Triplet مشابه دوباره تولید نشود. زمان O(n²) بعد از Sort و فضای اضافی وابسته به Sort است؛ خروجی در بدترین حالت O(n²) می‌تواند باشد. اگر ورودی باید حفظ شود قبل از Sort کپی می‌گیرم.

**Example** برای [-1,0,1,2,-1,-4] خروجی شامل [-1,-1,2] و [-1,0,1] است؛ دو ترتیب مختلف یک Triplet شمرده نمی‌شوند.

```js
function threeSum(values) {
  const a = [...values].sort((x, y) => x - y);
  const result = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    if (a[i] > 0) break;
    let l = i + 1, r = a.length - 1;
    while (l < r) {
      const sum = a[i] + a[l] + a[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        result.push([a[i], a[l], a[r]]);
        const leftValue = a[l], rightValue = a[r];
        while (l < r && a[l] === leftValue) l++;
        while (l < r && a[r] === rightValue) r--;
      }
    }
  }
  return result;
}
```

**Follow-up questions** #044 مسئلهٔ Two Sum با عدد تکراری را حل کنید. · #345 چطور حاصل‌ضرب همه عناصر به‌جز خود عنصر را بدون تقسیم حساب کنیم؟

## 345. How do you compute product except self without division?

چطور حاصل‌ضرب همه عناصر به‌جز خود عنصر را بدون تقسیم حساب کنیم؟

> برای Product Except Self بدون Division، آرایه خروجی را ابتدا با ضرب تمام عناصر سمت چپ هر اندیس پر می‌کنم. سپس از راست به چپ یک ضرب تجمعی از عناصر سمت راست نگه می‌دارم و در خروجی همان اندیس ضرب می‌کنم. بنابراین نتیجه برای هر i حاصل‌ضرب همه عناصر قبل و بعد از i است. زمان O(n) و فضای کمکی O(1) در صورت عدم حساب Array خروجی است. این روش صفرها را بدون تقسیم مدیریت می‌کند: با یک صفر فقط موقعیت همان صفر ممکن است حاصل غیرصفر داشته باشد و با دو صفر همه نتایج صفرند. نوع عددی باید از Overflow یا Precision Loss محافظت کند.

**Example** برای [1,2,3,4] نتیجه [24,12,8,6] است؛ برای [2,0,3] خروجی [0,6,0] می‌شود.

```js
function products(a){
  const out=Array(a.length).fill(1)
  let p=1
  for(let i=0;i<a.length;i++){out[i]=p; p*=a[i]}
  p=1
  for(let i=a.length-1;i>=0;i--){out[i]*=p; p*=a[i]}
  return out
}
```

**Follow-up questions** #344 چطور Three Sum را بدون جواب تکراری حل کنیم؟ · #347 چطور زیرآرایه با بیشترین حاصل‌ضرب را پیدا کنیم؟

## 346. How do you find the maximum subarray sum?

چطور بیشترین جمع زیرآرایه پیوسته را پیدا کنیم؟

> Kadane’s Algorithm بهترین جمع زیرآرایه پیوسته را با دو مقدار نگه می‌دارد. bestEnding در هر مرحله بیشینه جمع زیرآرایه‌ای است که دقیقاً در عنصر جاری خاتمه می‌یابد؛ باید بین شروع یک زیرآرایه از x و ادامه جمع قبلی با x انتخاب کنم. best جواب کلی و بیشینه همه bestEndingهای دیده‌شده است. این Recurrence به نتیجه مرحله قبلی وابسته است، پس زمان O(n) و فضای O(1) دارد. اگر زیرآرایه باید غیرخالی باشد، هر دو مقدار را از اولین عضو شروع می‌کنم تا Array کاملاً منفی هم صحیح شود. برای بازگرداندن اندیس‌ها می‌توان شروع موقت و مرزهای بهترین بازه را ثبت کرد.

**Example** برای [-2,1,-3,4,-1,2,1,-5,4] بهترین زیربازه [4,-1,2,1] با جمع 6 است. برای [-4,-2,-9] جواب -2 است.

```js
function kadane(a){
  if(!a.length) return null
  let end=a[0],best=end
  for(let i=1;i<a.length;i++){
    end=Math.max(a[i],end+a[i])
    best=Math.max(best,end)
  }
  return best
}
```

**Follow-up questions** #347 چطور زیرآرایه با بیشترین حاصل‌ضرب را پیدا کنیم؟ · #344 چطور Three Sum را بدون جواب تکراری حل کنیم؟

## 347. How do you find the maximum product subarray?

چطور زیرآرایه با بیشترین حاصل‌ضرب را پیدا کنیم؟

> در Maximum Product Subarray فقط بیشینه حاصل‌ضرب کافی نیست، چون ضرب یک عدد منفی می‌تواند کمینه منفی قبلی را به بیشینه مثبت تبدیل کند. در هر اندیس maxEnding و minEnding را با سه گزینه x، x*maxEndingPrev و x*minEndingPrev محاسبه می‌کنم. مقدار بهترین حاصل‌ضرب کلی با maxEnding به‌روز می‌شود. صفر باعث می‌شود گزینه شروع مجدد از عنصر بعدی اهمیت پیدا کند. برای زیرآرایه غیرخالی از اولین عنصر مقداردهی می‌کنم. زمان O(n) و فضای O(1) است؛ Overflow یا Infinity در نوع Number باید متناسب با قرارداد بررسی شود.

**Example** در [2,3,-2,4] بهترین حاصل 6 از [2,3] است. در [-2,3,-4] کمینه میانی با ضرب منفی بعدی به 24 تبدیل می‌شود.

```js
function maxProductSubarray(a) {
  if (!a.length) return null;
  let maxEnd = a[0], minEnd = a[0], best = a[0];
  for (let i = 1; i < a.length; i++) {
    const x = a[i], previousMax = maxEnd, previousMin = minEnd;
    maxEnd = Math.max(x, x * previousMax, x * previousMin);
    minEnd = Math.min(x, x * previousMax, x * previousMin);
    best = Math.max(best, maxEnd);
  }
  return best;
}
```

**Follow-up questions** #346 چطور بیشترین جمع زیرآرایه پیوسته را پیدا کنیم؟ · #348 چطور بیشترین سود خرید و فروش سهم را با یک معامله حساب کنیم؟

## 348. How do you find the best single stock trade?

چطور بیشترین سود خرید و فروش سهم را با یک معامله حساب کنیم؟

> برای بیشترین سود یک معامله، باید اندیس خرید قبل از فروش باشد. Array قیمت‌ها را از چپ به راست پیمایش می‌کنم و کمترین قیمت مشاهده‌شده تا امروز را نگه می‌دارم. در هر روز، سود فروش امروز برابر current−minPrice است و اگر از best بیشتر باشد بهترین سود را تغییر می‌دهم. سپس یا همزمان طبق قرارداد، کمترین قیمت گذشته را به‌روز می‌کنم. اگر معامله اجباری نیست، بهترین سود از صفر آغاز می‌شود تا بازار کاملاً نزولی جواب صفر بدهد. هر قیمت یک بار بررسی می‌شود، پس زمان O(n) و فضای O(1) است.

**Example** در [7,1,5,3,6,4] خرید با 1 و فروش با 6 سود 5 می‌دهد. در [7,6,4,3,1] معامله نمی‌کنم و پاسخ صفر است.

**Follow-up questions** #347 چطور زیرآرایه با بیشترین حاصل‌ضرب را پیدا کنیم؟ · #349 چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟

## 349. How do you find a majority element using O(1) extra space?

چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟

> Boyer-Moore Majority Vote برای یافتن عنصری است که بیش از نصف کل عناصر تکرار شده باشد. Candidate و Count نگه می‌دارم؛ اگر Count صفر شد عنصر جاری Candidate جدید است، اگر برابر Candidate بود Count را زیاد و در غیر این صورت کم می‌کنم. این فرایند زوج‌های متفاوت را خنثی می‌کند و اگر Majority واقعاً وجود داشته باشد، نمی‌تواند کاملاً حذف شود. اگر وجود Majority تضمین نشده، با پیمایش دوم فراوانی Candidate را بررسی می‌کنم تا صرفاً بیشترین یا آخرین Candidate اشتباه برنگردد. زمان O(n) و فضای O(1) است.

**Example** در [2,2,1,1,1,2,2]، مقدار 2 چهار بار از هفت عضو تکرار شده و پس از Vote و اعتبارسنجی جواب است. در [1,2,3] Majority نداریم.

```js
function majorityElement(a) {
  if (!a.length) return undefined;
  let candidate, votes = 0;
  for (const value of a) {
    if (votes === 0) candidate = value;
    votes += value === candidate ? 1 : -1;
  }
  let count = 0;
  for (const value of a) if (value === candidate) count++;
  return count > a.length / 2 ? candidate : undefined;
}
```

**Follow-up questions** #348 چطور بیشترین سود خرید و فروش سهم را با یک معامله حساب کنیم؟ · #350 چطور بلندترین دنباله اعداد متوالی را در داده نامرتب بیابیم؟

## 350. How do you find the longest consecutive sequence in unsorted data?

چطور بلندترین دنباله اعداد متوالی را در داده نامرتب بیابیم؟

> برای Longest Consecutive Sequence ابتدا از عناصر HashSet می‌سازم تا Lookup و حذف تکراری‌ها سریع باشد. تنها از مقداری شروع می‌کنم که x−1 در Set وجود ندارد؛ بنابراین ابتدای یک دنباله است. سپس x+1، x+2 و ... را تا اولین مقدار ناموجود بررسی و طول را ثبت می‌کنم. چون از اعضای میانی دوباره شروع نمی‌کنم، هر مقدار یکتا حداکثر یک بار در پیمایش دنباله کامل بررسی می‌شود. زمان مورد انتظار O(n) و فضای O(n) است. ورودی نامرتب، عدد منفی و تکرارها مشکلی ندارند؛ برای اعداد صحیح خارج از Safe Integer در JS باید نوع مناسب انتخاب شود.

**Example** در [100,4,200,1,3,2] تنها دنباله طولانی از 1 شروع و به 4 ختم می‌شود، پس بیشترین طول 4 است.

```js
function consecutive(a){
  const s=new Set(a)
  let best=0
  for(const x of s){
    if(s.has(x-1)) continue
    let y=x
    while(s.has(y)) y++
    best=Math.max(best,y-x)
  }
  return best
}
```

**Follow-up questions** #349 چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟ · #351 چطور اولین عدد صحیح مثبت غایب را درجا پیدا کنیم؟

## 351. How do you find the first missing positive in place?

چطور اولین عدد صحیح مثبت غایب را درجا پیدا کنیم؟

> برای یافتن اولین عدد صحیح مثبت غایب در Array طول n، می‌دانم پاسخ حتماً بین 1 و n+1 است. هر عدد x در بازه 1 تا n باید به اندیس x−1 منتقل شود. در پیمایش Array، تا وقتی مقدار معتبر است و با مقدار مقصدش برابر نیست، آن‌ها را Swap می‌کنم. شرط برابری از حلقه بی‌پایان روی تکرارها جلوگیری می‌کند. بعد از Place کردن مقادیر، اولین اندیسی که a[i]≠i+1 باشد جواب i+1 است؛ اگر همه درست باشند n+1. چون هر Swap حداقل یک مقدار را سر جای نهایی قرار می‌دهد، زمان O(n) و فضای O(1) است و ورودی تغییر می‌کند.

**Example** در [3,4,-1,1]، پس از قرار دادن 1 و 3 و 4 در خانه‌های درست، خانه مربوط به 2 خالی از مقدار 2 است؛ جواب 2 می‌شود.

```js
function firstMissingPositive(a) {
  for (let i = 0; i < a.length; i++) {
    while (Number.isInteger(a[i]) && a[i] >= 1 && a[i] <= a.length &&
           a[a[i] - 1] !== a[i]) {
      const dest = a[i] - 1;
      [a[i], a[dest]] = [a[dest], a[i]];
    }
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== i + 1) return i + 1;
  }
  return a.length + 1;
}
```

**Follow-up questions** #350 چطور بلندترین دنباله اعداد متوالی را در داده نامرتب بیابیم؟ · #349 چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟

## 352. How do you answer many immutable range sum queries?

چطور تعداد زیادی پرس‌وجوی جمع بازه روی آرایه ثابت را پاسخ دهیم؟

> برای Queryهای مکرر جمع بازه روی Array ثابت، یک Prefix Sum به طول n+1 می‌سازم. P[0]=0 و P[i+1]=P[i]+a[i]. بنابراین P[i] جمع تمام عناصر قبل از اندیس i است. جمع بازه بسته [l,r] از P[r+1]−P[l] به دست می‌آید و برای بازه نیمه‌باز [l,r) از P[r]−P[l]. پیش‌پردازش O(n)، حافظه O(n) و زمان هر Query برابر O(1) است. اگر عناصر تغییر کنند، به‌روزرسانی Prefix Sum ممکن است O(n) شود؛ برای Query و Update آنلاین از Fenwick Tree یا Segment Tree استفاده می‌کنم.

**Example** در [2,4,7]، P=[0,2,6,13] است. جمع اندیس بسته 1 تا 2 با P[3]−P[1] برابر 13−2=11 است.

**Follow-up questions** #353 چطور افزایش مقدار روی تعداد زیادی بازه را بهینه اعمال کنیم؟ · #354 تفاوت Fenwick Tree و Segment Tree برای پرس‌وجوهای آنلاین چیست؟

## 353. How do you apply many range increments efficiently?

چطور افزایش مقدار روی تعداد زیادی بازه را بهینه اعمال کنیم؟

> وقتی تعداد زیادی Range Update داریم و فقط Array نهایی لازم است، از Difference Array استفاده می‌کنم. برای افزودن v به بازه بسته [l,r]، در diff[l] مقدار v اضافه و اگر r+1 در محدوده بود از diff[r+1] مقدار v کم می‌کنم. سپس Prefix Sum از diff می‌گیرم و تغییر تجمعی را به Array اصلی اضافه می‌کنم. هر Update زمان O(1) و بازسازی کل Array زمان O(n) دارد؛ برای q تغییر، O(n+q) زمان و O(n) فضای اضافه لازم است. اگر بین Updateها Query فوری داریم، باید Fenwick یا Segment Tree متناسب انتخاب کنیم. اندیس خروج از بازه را اعتبارسنجی می‌کنم.

**Example** روی [0,0,0,0] برای +3 در بازه بسته 1 تا 2، diff به [0,3,0,-3] تبدیل می‌شود و Prefix آن [0,3,3,0] است.

**Follow-up questions** #352 چطور تعداد زیادی پرس‌وجوی جمع بازه روی آرایه ثابت را پاسخ دهیم؟ · #354 تفاوت Fenwick Tree و Segment Tree برای پرس‌وجوهای آنلاین چیست؟

## 354. Fenwick tree or segment tree for online queries?

تفاوت Fenwick Tree و Segment Tree برای پرس‌وجوهای آنلاین چیست؟

> Fenwick Tree یا BIT ساختار فشرده برای Prefix Sum با Point Update است و عملیات Add و جمع پیشوند را در O(log n) و فضای O(n) انجام می‌دهد. جمع بازه از تفاضل دو Prefix به دست می‌آید. Segment Tree داده را روی بازه‌های سلسله‌مراتبی تجمیع می‌کند و Query و Update نقطه‌ای را در O(log n) برای عملیات Associative مانند sum، min و max پشتیبانی می‌کند. با Lazy Propagation می‌توان Range Update و Range Queryهای سازگار را نیز لگاریتمی کرد. ساخت معمول Segment Tree زمان و فضای O(n) دارد ولی ضریب حافظه آن بیشتر است. برای جمع ساده Fenwick سبک‌تر و برای Queryهای پیچیده Segment Tree منعطف‌تر است.

**Example** برای شمارنده فروش با Update نقطه‌ای و جمع بازه از Fenwick استفاده می‌کنم؛ برای پرسش کمینه قیمت بین ساعت ۲ تا ۵ و Update قیمت از Segment Tree مناسب است.

**Follow-up questions** #352 چطور تعداد زیادی پرس‌وجوی جمع بازه روی آرایه ثابت را پاسخ دهیم؟ · #353 چطور افزایش مقدار روی تعداد زیادی بازه را بهینه اعمال کنیم؟

## 355. How do you find the smallest positive window reaching a target?

چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟

> اگر همه عناصر مثبت یا غیرمنفی باشند و هدف مثبت باشد، برای یافتن کوتاه‌ترین زیرآرایه با جمع حداقل target از Sliding Window استفاده می‌کنم. right را جلو می‌برم و مقدار عضو جدید را به sum اضافه می‌کنم. تا وقتی sum>=target است، طول پنجره را ثبت و با حذف عضو left سعی می‌کنم بازه را کوتاه‌تر کنم. چون جمع با افزودن عدد غیرمنفی کاهش نمی‌یابد، left هیچ‌وقت لازم نیست عقب برود. هر عنصر حداکثر یک بار وارد و یک بار خارج می‌شود، پس زمان O(n) و فضای O(1) است. اگر عدد منفی مجاز باشد این ناوردایی معتبر نیست و مسئله ممکن است به Prefix Sum و Monotonic Deque نیاز داشته باشد.

**Example** برای [2,3,1,2,4,3] و هدف 7، بهترین پنجره [4,3] با طول 2 است. اگر هیچ پنجره‌ای به هدف نرسد، طبق قرارداد صفر یا -1 برمی‌گردانم.

```js
function minPositiveWindow(a, target) {
  if (target <= 0) return 0;
  let left = 0, sum = 0, best = Infinity;
  for (let right = 0; right < a.length; right++) {
    sum += a[right]; // All elements must be non-negative.
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= a[left++];
    }
  }
  return Number.isFinite(best) ? best : 0;
}
```

**Follow-up questions** #356 چطور بیشینه پنجره‌های لغزان را در O(n) حساب کنیم؟ · #357 چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟

## 356. How do you compute sliding window maxima in O(n)?

چطور بیشینه پنجره‌های لغزان را در O(n) حساب کنیم؟

> برای بیشینه هر پنجره طول k، Monotonic Deque از اندیس‌ها نگه می‌دارم که مقدار عناصر آن نزولی است. با رسیدن به اندیس i، هر اندیس با j<=i−k را از جلو حذف می‌کنم. سپس از عقب تمام اندیس‌هایی که مقدارشان <=a[i] است حذف می‌شوند، چون عنصر جدید حداقل هم‌ارز است و دیرتر منقضی خواهد شد. i را به انتها اضافه و پس از کامل شدن پنجره مقدار اندیس ابتدای Deque را خروجی می‌کنم. هر اندیس حداکثر یک بار درج و حذف می‌شود، پس زمان O(n) و فضای O(k) است. در JavaScript با Deque واقعی یا بافر حلقوی از shift تکراری پرهزینه اجتناب می‌کنم.

**Example** برای [1,3,-1,5,2] و k=3، پنجره‌ها بیشینه‌های 3،5،5 دارند؛ اندیس 3 مقدار 5 دارد و اندیس‌های کم‌ارزش‌تر قبلی از Deque حذف می‌شوند.

```js
function slidingWindowMax(a, k) {
  if (!Number.isInteger(k) || k < 1 || k > a.length) return [];
  const q = Array(k); // circular deque of indices
  let head = 0, size = 0;
  const result = [];
  for (let i = 0; i < a.length; i++) {
    while (size && q[head] <= i - k) {
      head = (head + 1) % k;
      size--;
    }
    while (size && a[q[(head + size - 1) % k]] <= a[i]) size--;
    q[(head + size) % k] = i;
    size++;
    if (i >= k - 1) result.push(a[q[head]]);
  }
  return result;
}
```

**Follow-up questions** #355 چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟ · #357 چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟

## 357. How do you find the minimum covering substring?

چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟

> در Minimum Window Substring لازم است پنجره تمام نویسه‌های هدف را با تعداد تکرار صحیح پوشش دهد. ابتدا Frequency Map از هدف می‌سازم و با حرکت right، فراوانی نویسه‌های موجود در Window را به‌روز می‌کنم. وقتی تمام نیازها برآورده شوند، left را تا جایی که اعتبار حفظ شود جلو می‌برم و کوتاه‌ترین بازه را ثبت می‌کنم. خروج یک نویسه ضروری که شمارشش از نیاز کمتر شود، پنجره را نامعتبر می‌کند و دوباره right باید حرکت کند. هر نویسه حداکثر دو بار پردازش می‌شود، پس زمان مورد انتظار O(n+m) و فضای O(k) برای k نویسه متمایز هدف است. هدف خالی پاسخ رشته خالی دارد.

**Example** در ADOBECODEBANC و هدف ABC، ابتدا یک پنجره معتبر پیدا می‌شود و در نهایت BANC کوتاه‌ترین پنجره است. اگر هدف AABC باشد، دو A لازم است.

```js
function minimumWindow(s, t) {
  if (!t.length) return "";
  const need = new Map(); // UTF-16 code units, as used by string indices
  for (let i = 0; i < t.length; i++) {
    need.set(t[i], (need.get(t[i]) ?? 0) + 1);
  }
  const counts = new Map();
  let have = 0, left = 0, bestStart = 0, bestLength = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.has(c)) {
      counts.set(c, (counts.get(c) ?? 0) + 1);
      if (counts.get(c) === need.get(c)) have++;
    }
    while (have === need.size) {
      const length = right - left + 1;
      if (length < bestLength) {
        bestStart = left;
        bestLength = length;
      }
      const removed = s[left++];
      if (need.has(removed)) {
        if (counts.get(removed) === need.get(removed)) have--;
        counts.set(removed, counts.get(removed) - 1);
      }
    }
  }
  return Number.isFinite(bestLength)
    ? s.slice(bestStart, bestStart + bestLength)
    : "";
}
```

**Follow-up questions** #045 طول بلندترین زیررشتهٔ بدون تکرار را بیابید. · #355 چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟

## 358. How do you calculate trapped rainwater?

چطور حجم آب جمع‌شده بین میله‌ها را حساب کنیم؟

> مقدار آب روی هر اندیس i حداکثر صفر یا min(leftMax[i], rightMax[i])−height[i] است. می‌توان Prefix و Suffix Max ساخت، اما با دو اشاره‌گر فضای اضافی نمی‌خواهم. از چپ و راست شروع می‌کنم و بیشینه ارتفاع دیده‌شده هر طرف را نگه می‌دارم. سمتی که ارتفاع یا مرز بیشینه کوچک‌تر دارد، محدودکننده سطح آب آن سمت است؛ مقدار آب را حساب و اشاره‌گر همان طرف را جلو می‌برم. چون هر ستون فقط یک بار پردازش می‌شود، زمان O(n) و فضای O(1) است. ارتفاع‌ها باید غیرمنفی باشند و آب کناره‌ها صفر است.

**Example** در [3,0,2,0,4]، آب روی خانه‌های داخلی به ترتیب 3،1،3 است؛ مجموع آب 7 واحد می‌شود.

```js
function trappedRainwater(a) {
  let l = 0, r = a.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (l <= r) {
    if (a[l] <= a[r]) {
      leftMax = Math.max(leftMax, a[l]);
      water += leftMax - a[l++];
    } else {
      rightMax = Math.max(rightMax, a[r]);
      water += rightMax - a[r--];
    }
  }
  return water;
}
```

**Follow-up questions** #357 چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟ · #359 چطور بیشترین مساحت بین دو دیواره را پیدا کنیم؟

## 359. How do you find the largest container area?

چطور بیشترین مساحت بین دو دیواره را پیدا کنیم؟

> مساحت Container میان دو خط i و j برابر min(height[i],height[j])×(j−i) است. از دو انتهای Array شروع می‌کنم و مساحت را ثبت می‌کنم. سپس اشاره‌گر مربوط به خط کوتاه‌تر را به داخل می‌برم، چون اگر خط کوتاه ثابت بماند و خط بلندتر را جابه‌جا کنیم، عرض کاهش می‌یابد و ارتفاع محدودکننده بهتر نمی‌شود. این استدلال اجازه می‌دهد یک Candidate را بدون از دست دادن جواب بهینه حذف کنیم. هر گام یکی از مرزها حرکت می‌کند، پس O(n) زمان و O(1) فضا داریم. برای کمتر از دو خط مساحت صفر است.

**Example** در [1,8,6,2,5,4,8,3,7] بهترین زوج اندیس 1 و 8 با ارتفاع محدودکننده 7 و عرض7 است و مساحت 49 می‌شود.

**Follow-up questions** #357 چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟ · #355 چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟

## 360. How do you detect overlapping meetings?

چطور تداخل بازه‌های زمانی جلسه‌ها را تشخیص دهیم؟

> برای تشخیص اینکه آیا یک اتاق برای تمام جلسات کافی است، Intervalها را بر اساس زمان شروع مرتب می‌کنم. سپس بازه‌ها را به ترتیب بررسی می‌کنم و اگر Start جلسه جاری قبل از End جلسه قبلی باشد تداخل وجود دارد. برای جلسه‌های نیمه‌باز [start,end) پایان یک جلسه در لحظه شروع جلسه بعد تداخل ندارد. اگر فقط سؤال وجود هر تداخل است می‌توان در اولین برخورد متوقف شد. مرتب‌سازی O(n log n) و پیمایش O(n) زمان دارد؛ اگر ورودی از قبل مرتب باشد فقط O(n) است. End<Start ورودی نامعتبر است.

**Example** جلسات [9,10) و [10,11) در یک اتاق جا می‌شوند ولی [9,10:30) و [10,11) هم‌پوشانی دارند.

**Follow-up questions** #041 بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟ · #362 چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟

## 361. How do you compute the minimum number of meeting rooms?

چطور حداقل تعداد اتاق موردنیاز جلسه‌ها را محاسبه کنیم؟

> تعداد اتاق حداقل برابر بیشترین تعداد جلسه‌های هم‌زمان فعال است. با Sweep Line می‌توان همه Start و Endها را مرتب کرد، در شروع یک واحد اضافه و در پایان یک واحد کم کرد و بیشینه شمارنده را نگه داشت. برای بازه نیمه‌باز، End هم‌زمان را قبل از Start پردازش می‌کنم تا اتاق آزاد دوباره قابل استفاده باشد. روش دیگر Min Heap از Endهای اتاق‌های فعال است که قبل از درج جلسه جدید تمام اتاق‌های خاتمه‌یافته را تخلیه می‌کند. زمان O(n log n) و فضای O(n) است. جلسه با طول صفر را طبق قرارداد حذف یا معتبرسازی می‌کنم.

**Example** برای [0,30)، [5,10) و [15,20)، در لحظه 5 دو جلسه فعال هستند و در 15 دوباره دو جلسه؛ پس دو اتاق کافی است.

```js
function minimumMeetingRooms(intervals) {
  const events = [];
  for (const [start, end] of intervals) {
    if (end < start) throw new RangeError("Invalid interval");
    if (end === start) continue;
    events.push([start, 1], [end, -1]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let active = 0, best = 0;
  for (const [, delta] of events) {
    active += delta;
    best = Math.max(best, active);
  }
  return best;
}
```

**Follow-up questions** #362 چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟ · #041 بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟

## 362. How do you maximize the number of non-overlapping jobs?

چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟

> برای بیشترین تعداد Job بدون تداخل با وزن یکسان، Intervalها را بر اساس End صعودی مرتب می‌کنم. اولین کار ممکن را انتخاب و سپس هر کاری که Start آن حداقل End آخرین کار انتخاب‌شده باشد می‌پذیرم. انتخاب زودترین پایان فضای زمانی باقی‌مانده را حداکثر می‌کند و با Exchange Argument می‌توان نشان داد یک جواب بهینه وجود دارد که همین انتخاب را دارد. زمان O(n log n) برای Sort و O(n) بعد از Sort است. این Greedy برای Jobهای دارای سود متفاوت الزاماً بهینه نیست و آن مسئله Weighted Interval Scheduling است.

**Example** از میان [1,5)، [1,2) و [2,4)، دو کار کوتاه را انتخاب می‌کنم؛ انتخاب [1,5) فقط یک کار می‌دهد.

**Follow-up questions** #041 بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟ · #361 چطور حداقل تعداد اتاق موردنیاز جلسه‌ها را محاسبه کنیم؟

## 363. How do you schedule weighted intervals?

چطور بازه‌های زمانی وزن‌دار را زمان‌بندی کنیم؟

> در Weighted Interval Scheduling هر Job دارای Start، End و Value است و هدف بیشترین مجموع Valueهای بدون تداخل است. Jobها را بر اساس End مرتب می‌کنم و برای هر i با Binary Search آخرین Job سازگار p(i) را پیدا می‌کنم که End آن <=Start(i) باشد. در DP، best[i] برابر بیشینه رد کردن Job فعلی یعنی best[i−1] و انتخاب آن یعنی value[i]+best[p(i)] است. با نگه‌داشتن تصمیم‌ها می‌توان مجموعه انتخاب‌شده را بازسازی کرد. Sort و محاسبه pها O(n log n)، DP زمان O(n) و فضا O(n) دارد. Greedy زودترین پایان در حالت وزن‌دار لزوماً پاسخ بهینه نیست.

**Example** اگر یک Job با ارزش 10 با دو Job سازگار دارای سودهای 4 و4 تداخل دارد، انتخاب آن یک Job بهتر است. DP هر دو گزینه را با هم مقایسه می‌کند.

**Follow-up questions** #041 بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟ · #362 چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟

## 364. How do you validate nested brackets?

چطور معتبر بودن پرانتزها و براکت‌های تودرتو را بررسی کنیم؟

> چون براکت‌ها به‌صورت تودرتو بسته می‌شوند، آخرین براکت باز باید اولین براکت بسته متناظر باشد؛ Stack دقیقاً این رفتار LIFO را دارد. هر براکت باز را Push می‌کنم و برای براکت بسته بررسی می‌کنم Stack خالی نباشد و Top از نوع متناظر باشد، سپس Pop می‌کنم. در صورت عدم انطباق بلافاصله false می‌دهم. بعد از پایان ورودی Stack باید خالی باشد تا براکت باز اضافی نداشته باشیم. زمان O(n) و فضای O(n) در بدترین حالت است. درباره سایر نویسه‌ها قرارداد مشخص می‌کنم؛ نسخه فعلی فقط براکت‌ها را می‌پذیرد.

**Example** رشته ([)] نامعتبر است چون پس از [، ابتدا ] باید بیاید. رشته ([]{}) معتبر و رشته خالی در صورت قرارداد معمول معتبر است.

```js
function brackets(s){
  const stack=[],pairs={')':'(',']':'[','}':'{'}
  for(const c of s){
    if('([{'.includes(c)) stack.push(c)
    else if(!stack.length || stack.pop()!==pairs[c]) return false
  }
  return stack.length===0
}
```

**Follow-up questions** #365 چطور صف را با دو پشته پیاده‌سازی کنیم؟ · #366 چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟

## 365. How do you implement a queue with two stacks?

چطور صف را با دو پشته پیاده‌سازی کنیم؟

> Queue با FIFO عمل می‌کند. برای ساخت آن با دو Stack، Enqueue همیشه عنصر را روی Stack ورودی Push می‌کند. برای Dequeue یا Peek اگر Stack خروجی خالی باشد، همه عناصر ورودی را Pop و روی خروجی Push می‌کنم؛ ترتیب معکوس می‌شود و قدیمی‌ترین عنصر بالای Stack خروجی قرار می‌گیرد. تا وقتی خروجی خالی نشده، دوباره انتقال انجام نمی‌دهم. یک Dequeue خاص ممکن است O(n) طول بکشد، ولی هر عنصر حداکثر یک بار منتقل می‌شود، پس هزینه Amortized هر عملیات O(1) و فضا O(n) است. خروجی Queue خالی باید قرارداد undefined یا Error مشخص داشته باشد.

**Example** A و B را Enqueue می‌کنم. اولین Dequeue با انتقال دو عنصر A را می‌دهد. اگر C وارد شود، ابتدا B و بعد C خارج می‌شوند.

```js
class QueueWithStacks {
  constructor() {
    this.input = [];
    this.output = [];
  }
  enqueue(value) { this.input.push(value); }

  refill() {
    if (this.output.length) return;
    while (this.input.length) this.output.push(this.input.pop());
  }

  dequeue() {
    this.refill();
    return this.output.pop();
  }

  peek() {
    this.refill();
    return this.output.at(-1);
  }
}
```

**Follow-up questions** #366 چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟ · #364 چطور معتبر بودن پرانتزها و براکت‌های تودرتو را بررسی کنیم؟

## 366. How do you implement a minimum stack?

چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟

> Min Stack باید Push، Pop، Top و getMin را در O(1) انجام دهد. یک Stack اصلی و Stack دوم برای کمینه‌ها نگه می‌دارم. هنگام Push اگر مقدار جدید <= کمینه فعلی باشد آن را روی Stack دوم نیز Push می‌کنم. هنگام Pop اگر مقدار حذف‌شده برابر Top کمینه باشد از Stack دوم هم Pop می‌کنم. استفاده از <= مهم است تا کمینه تکراری پس از حذف یکی باقی بماند. طرح دیگر ذخیره زوج value/minAtThisDepth در هر Node است. فضای اضافی در بدترین حالت O(n) است.

**Example** با Push مقادیر 3،1،1 و سپس Pop یک عضو، هنوز کمینه 1 است. تنها پس از حذف 1 دوم، کمینه به 3 تغییر می‌کند.

**Follow-up questions** #365 چطور صف را با دو پشته پیاده‌سازی کنیم؟ · #367 چطور برای هر عدد عنصر بزرگ‌تر بعدی را پیدا کنیم؟

## 367. How do you find the next greater element?

چطور برای هر عدد عنصر بزرگ‌تر بعدی را پیدا کنیم؟

> برای یافتن Next Greater Element برای هر عضو Array، Monotonic Stack از اندیس عناصر بدون جواب نگه می‌دارم که مقدارشان معمولاً نزولی یا غیرصعودی است. هنگام رسیدن به عنصر جاری، تا وقتی آن از مقدار Top بزرگ‌تر است، عنصر Top را Pop و جواب آن را مقدار جاری قرار می‌دهم. سپس اندیس جاری را Push می‌کنم. پس از پایان، اندیس‌های باقی‌مانده جواب بزرگ‌تر در راست ندارند و با -1 یا null مشخص می‌شوند. هر اندیس فقط یک بار Push و Pop می‌شود، پس O(n) زمان و O(n) فضا داریم. در شرط اکیداً بزرگ‌تر، مقادیر مساوی را Pop نمی‌کنم.

**Example** در [2,1,3] با ورود 3، ابتدا 1 و سپس 2 جواب خود را می‌گیرند؛ خروجی [3,3,-1] است.

**Follow-up questions** #368 چطور بزرگ‌ترین مستطیل در هیستوگرام را پیدا کنیم؟ · #366 چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟

## 368. How do you find the largest histogram rectangle?

چطور بزرگ‌ترین مستطیل در هیستوگرام را پیدا کنیم؟

> در Largest Rectangle in Histogram، مساحت مستطیل برابر ارتفاع کمترین ستون در بازه ضربدر عرض بازه است. با Monotonic Increasing Stack اندیس ستون‌ها را نگه می‌دارم. وقتی ارتفاع جدید کوچک‌تر از Top است، ستون‌های بلندتر را Pop می‌کنم؛ Top جدید Stack مرز چپ کوچک‌تر و اندیس جاری مرز راست کوچک‌تر برای ستون Pop‌شده است. عرض برابر i−left−1 و در صورت عدم مرز چپ، left=-1 است. یک Sentinel ارتفاع صفر در انتها باعث تخلیه Stack می‌شود. هر اندیس یک بار درج و حذف می‌شود، پس زمان O(n) و فضای O(n) است. ارتفاع‌ها غیرمنفی‌اند و رفتار ارتفاع مساوی را با قرارداد Stack سازگار می‌کنم.

**Example** در [2,1,5,6,2,3]، ستون‌های 5 و6 مستطیل با ارتفاع 5 و عرض 2 ایجاد می‌کنند که مساحت 10 دارد.

**Follow-up questions** #367 چطور برای هر عدد عنصر بزرگ‌تر بعدی را پیدا کنیم؟ · #366 چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟

## 369. How do you reverse a singly linked list iteratively?

چطور لیست پیوندی یک‌طرفه را با حلقه معکوس کنیم؟

> برای Reverse کردن Singly Linked List به‌صورت Iterative، prev=null، current=head و next موقت دارم. در هر دور ابتدا next=current.next را ذخیره می‌کنم تا بخش پردازش‌نشده از بین نرود. سپس current.next را به prev تغییر می‌دهم و prev و current را جلو می‌برم. ناوردا این است که prev سر بخش معکوس‌شده و current ابتدای بخش هنوز پردازش‌نشده است. در پایان current=null و prev سر جدید List است. هر گره یک بار بررسی می‌شود، زمان O(n) و فضای O(1) است. برای لیست خالی null و برای یک گره همان گره برمی‌گردد.

**Example** در A→B→C، ابتدا A.next=null و بعد B.next=A و C.next=B می‌شود؛ سر جدید C است.

```js
function reverseList(node){
  let prev=null
  while(node){
    const next=node.next
    node.next=prev
    prev=node
    node=next
  }
  return prev
}
```

**Follow-up questions** #370 چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟ · #372 چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟

## 370. How do you find the middle of a linked list in one pass?

چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟

> برای یافتن وسط Linked List بدون دانستن طول، دو اشاره‌گر slow و fast را از head شروع می‌کنم. slow در هر دور یک گره و fast دو گره جلو می‌روند. تا زمانی که fast و fast.next وجود دارند ادامه می‌دهم. وقتی fast به انتها برسد، slow تقریباً نصف مسیر را طی کرده و وسط List است. زمان O(n) و فضای O(1) است. در تعداد زوج این فرمول وسط دوم را برمی‌گرداند؛ اگر وسط اول خواسته شود شرط یا مقدار اولیه fast را تغییر می‌دهم. برای List خالی head=null برمی‌گردد و فرض بدون چرخه بودن مهم است.

**Example** در A→B→C→D، slow پس از دو دور در C است. برای وسط اول می‌توان fast را از B آغاز کرد تا B بازگردد.

**Follow-up questions** #369 چطور لیست پیوندی یک‌طرفه را با حلقه معکوس کنیم؟ · #372 چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟

## 371. How do you detect a cycle without extra memory?

چطور بدون حافظه اضافه چرخه لیست پیوندی را تشخیص دهیم؟

> Floyd Cycle Detection از دو اشاره‌گر slow و fast استفاده می‌کند که از head شروع می‌شوند. slow در هر مرحله یک Node و fast دو Node حرکت می‌کند. اگر fast یا fast.next برابر null شود، لیست پایان دارد و چرخه ندارد. اگر چرخه وجود داشته باشد، هر دو اشاره‌گر وارد آن می‌شوند و فاصله نسبی‌شان در هر دور یک واحد تغییر می‌کند؛ بنابراین حداکثر بعد از طول چرخه برخورد می‌کنند. مقایسه هویت Node اهمیت دارد، نه مقدار Node. زمان O(n) و فضای کمکی O(1) است؛ لیست خالی یا تک‌عضوی بدون self-loop چرخه ندارد.

**Example** در A→B→C→B، slow و fast داخل چرخه دوگرهی به همان Node می‌رسند. در لیست A→B→C→null، fast به انتها می‌رسد.

```js
function hasLinkedCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

**Follow-up questions** #372 چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟ · #370 چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟

## 372. How do you locate the start of a linked-list cycle?

چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟

> پس از تشخیص چرخه با Floyd، با فرض فاصله head تا ورودی چرخه μ و طول چرخه λ، مکان برخورد فاصله‌ای سازگار با مضربی از λ دارد چون fast دو برابر slow پیموده است. یکی از اشاره‌گرها را به head بازمی‌گردانم و دیگری را در محل برخورد نگه می‌دارم. هر دو را با سرعت یک Node در هر دور حرکت می‌دهم؛ بعد از μ گام در ورودی چرخه به هم می‌رسند. اگر در مرحله اول برخورد وجود نداشت، null برمی‌گردانم. زمان کل O(n) و فضای O(1) است. اگر head خودش ورودی چرخه باشد، نتیجه همان head خواهد بود.

**Example** در A→B→C→D→B، ورودی چرخه B است. بعد از برخورد Floyd، reset یکی از اشاره‌گرها به A و حرکت هم‌زمان، برخورد بعدی را در B ایجاد می‌کند.

```js
function linkedCycleStart(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let start = head;
      while (start !== slow) {
        start = start.next;
        slow = slow.next;
      }
      return start;
    }
  }
  return null;
}
```

**Follow-up questions** #370 چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟ · #369 چطور لیست پیوندی یک‌طرفه را با حلقه معکوس کنیم؟

## 373. How do you find where two lists intersect?

چطور نقطه تقاطع دو لیست پیوندی را پیدا کنیم؟

> برای تقاطع دو Singly Linked List بدون چرخه، تقاطع یعنی هر دو List به یک Node واقعی اشاره کنند، نه اینکه مقدارهایشان برابر باشد. دو اشاره‌گر از headA و headB شروع می‌شوند. هر اشاره‌گر وقتی به null رسید به head لیست دیگر منتقل می‌شود. به این ترتیب هرکدام مجموع طول دو List را می‌پیمایند و اختلاف طول بخش‌های مستقل خنثی می‌شود؛ اگر بخش مشترک وجود داشته باشد هم‌زمان به اولین Node مشترک می‌رسند، در غیر این صورت هر دو null می‌شوند. زمان O(m+n) و فضای O(1) است. در List دارای چرخه این قرارداد نیاز به الگوریتم اضافی دارد.

**Example** در A→X→Y و B→C→X→Y که X همان Object مشترک است، جواب X خواهد بود. دو Node با مقدار یکسان ولی Reference جدا تقاطع نیستند.

**Follow-up questions** #370 چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟ · #372 چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟

## 374. How do you remove the nth node from the end?

چطور nامین گره از انتهای لیست پیوندی را حذف کنیم؟

> برای حذف nامین Node از انتهای List در یک پیمایش، یک Dummy Node قبل head قرار می‌دهم و fast و slow را از آن شروع می‌کنم. fast را n گام جلو می‌برم؛ اگر قبل از تکمیل گام‌ها به null رسید، n بزرگ‌تر از طول List و نامعتبر است. سپس تا وقتی fast.next وجود دارد، هر دو اشاره‌گر را یک گام حرکت می‌دهم. اکنون slow درست در Node قبل از هدف قرار دارد و با slow.next=slow.next.next حذف انجام می‌شود. Dummy باعث می‌شود حذف head هم مانند بقیه باشد. زمان O(nList) و فضای O(1) است؛ n باید عدد صحیح مثبت باشد.

**Example** در A→B→C و n=3، slow همان Dummy باقی می‌ماند و حذف head نتیجه B→C می‌دهد. برای n=1 آخرین گره حذف می‌شود.

**Follow-up questions** #373 چطور نقطه تقاطع دو لیست پیوندی را پیدا کنیم؟ · #372 چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟

## 375. How do you validate a binary search tree?

چطور معتبر بودن درخت جست‌وجوی دودویی را بررسی کنیم؟

> اعتبار Binary Search Tree فقط با مقایسه هر فرزند مستقیم با والد مشخص نمی‌شود؛ هر Node باید محدودیت تمام Ancestorها را رعایت کند. در DFS برای هر Node بازه مجاز lower و upper می‌فرستم. اگر شرط strict یعنی lower<value<upper نقض شود، درخت نامعتبر است. برای فرزند چپ upper را مقدار Node و برای فرزند راست lower را مقدار Node قرار می‌دهم و محدودیت قبلی را حفظ می‌کنم. با فرض نبود کلید تکراری، مرزها باز هستند؛ اگر تکرار مجاز باشد سیاست Insert باید صریح باشد. هر گره یک بار پیمایش می‌شود و زمان O(n)، فضای پشته O(h) است. درخت خالی معتبر محسوب می‌شود.

**Example** اگر ریشه 10، فرزند چپ 5 و فرزند راستِ گره 5 مقدار 12 باشد، رابطه محلی با 5 درست است ولی 12 در زیردرخت چپ ریشه مجاز نیست.

```js
function validBST(node, lower = -Infinity, upper = Infinity) {
  if (!node) return true;
  if (!(lower < node.v && node.v < upper)) return false;
  return validBST(node.left, lower, node.v) &&
         validBST(node.right, node.v, upper);
}
```

**Follow-up questions** #378 چطور قطر یک درخت دودویی را محاسبه کنیم؟ · #379 چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟

## 376. How do you find the kth smallest value in a BST?

چطور kامین مقدار کوچک را در BST پیدا کنیم؟

> ویژگی BST این است که Inorder Traversal به ترتیب صعودی کلیدها را تولید می‌کند. با Stack صریح و Pointer جاری به چپ‌ترین Node می‌روم، سپس Node را Pop و شمارنده را افزایش می‌دهم و به زیردرخت راست آن می‌روم. وقتی شمارنده به k برسد همان مقدار پاسخ است و نیازی به پیمایش کل درخت نیست. زمان O(h+k) و فضای O(h) برای ارتفاع h است؛ در بدترین درخت نامتوازن زمان می‌تواند O(n) شود. k باید مثبت و حداکثر تعداد Nodeها باشد. برای Query رتبه مکرر می‌توان اندازه زیردرخت را در Tree نگهداری کرد تا جست‌وجو O(h) شود.

**Example** در BST با ریشه 3، فرزند چپ 1 و راست 5، Inorder برابر [1,3,5] است و عضو دوم 3 می‌شود.

**Follow-up questions** #379 چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟ · #375 چطور معتبر بودن درخت جست‌وجوی دودویی را بررسی کنیم؟

## 377. How do you check if a tree is height balanced?

چطور بررسی کنیم ارتفاع یک درخت متعادل است؟

> در Height-balanced Binary Tree اختلاف ارتفاع زیردرخت چپ و راست هر Node حداکثر یک است، نه فقط ریشه. یک DFS Postorder انجام می‌دهم تا ارتفاع هر فرزند را قبل از والد داشته باشم. برای Node خالی ارتفاع صفر در نظر می‌گیرم. اگر هر فرزند نامتعادل یا abs(leftHeight−rightHeight)>1 باشد، یک Sentinel مثل -1 برمی‌گردانم و محاسبه را ادامه نمی‌دهم. در حالت معتبر ارتفاع یک به علاوه Max دو ارتفاع است. هر Node یک بار بررسی می‌شود، پس زمان O(n)، فضای O(h) است. محاسبه دوباره Height برای هر Node ممکن است O(n²) شود.

**Example** زنجیره سه‌گرهی در ریشه اختلاف ارتفاع 2 دارد و نامتعادل است؛ درخت دو فرزند برگ به اختلاف صفر و وضعیت معتبر می‌رسد.

**Follow-up questions** #378 چطور قطر یک درخت دودویی را محاسبه کنیم؟ · #375 چطور معتبر بودن درخت جست‌وجوی دودویی را بررسی کنیم؟

## 378. How do you compute a binary tree diameter?

چطور قطر یک درخت دودویی را محاسبه کنیم؟

> Diameter درخت دودویی بلندترین مسیر میان هر دو Node بر حسب تعداد Edgeها است و لزوماً از ریشه عبور نمی‌کند. در DFS Postorder ارتفاع فرزند چپ و راست را حساب می‌کنم. اگر ارتفاع بر حسب تعداد Node و برای null برابر صفر تعریف شود، مجموع دو ارتفاع تعداد Edgeهای مسیر عبوری از Node جاری است. مقدار Global Diameter را با آن به‌روز و فقط 1+max(leftHeight,rightHeight) را به والد برمی‌گردانم، چون مسیر رو به بالا فقط یکی از شاخه‌ها را ادامه می‌دهد. زمان O(n)، فضای O(h) و جواب درخت خالی یا تک‌گرهی صفر است.

**Example** برای ریشه با دو برگ، ارتفاع هر شاخه 1 است و قطر 2 Edge می‌شود. مسیر بلندترین زیردرخت ممکن است ریشه کل درخت را شامل نشود.

**Follow-up questions** #379 چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟ · #380 چطور درخت دودویی را بدون ابهام Serialize کنیم؟

## 379. How do you find the lowest common ancestor in a binary tree?

چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟

> در Binary Tree معمولی برای Lowest Common Ancestor دو Node، از DFS استفاده می‌کنم. اگر Node جاری null یا یکی از هدف‌ها باشد همان را برمی‌گردانم. نتیجه جست‌وجوی چپ و راست را می‌گیرم؛ اگر هر دو غیرnull باشند، هدف‌ها در دو شاخه مجزا قرار دارند و Node جاری LCA است. اگر فقط یک طرف پاسخ داشته باشد، همان نتیجه را به بالا می‌برم. این نسخه فرض می‌کند هر دو Node در درخت وجود دارند؛ اگر تضمین نیست، باید وجود هر دو را جدا یا با شمارنده در همان پیمایش بررسی کنم. زمان O(n) و فضای O(h) است. در BST می‌توان از ترتیب کلید برای O(h) زمان استفاده کرد.

**Example** اگر دو برگ فرزند یک Node باشند، همان والد LCA است. اگر یکی از Nodeها جد دیگری باشد، همان جد جواب می‌شود.

**Follow-up questions** #378 چطور قطر یک درخت دودویی را محاسبه کنیم؟ · #380 چطور درخت دودویی را بدون ابهام Serialize کنیم؟

## 380. How do you serialize a binary tree unambiguously?

چطور درخت دودویی را بدون ابهام Serialize کنیم؟

> برای Serialization بدون ابهام از Preorder Traversal همراه Marker برای همه فرزندهای خالی استفاده می‌کنم. ابتدا مقدار Node را ثبت، سپس زیردرخت چپ و راست را به همان ترتیب Serialize می‌کنم. در Deserialize یک اشاره‌گر روی Tokenها دارم؛ اگر Marker خالی بود null وگرنه Node ایجاد و به‌ترتیب فرزند چپ و راست را بازسازی می‌کنم. اگر مقادیر می‌توانند با Delimiter یا Marker تداخل کنند، قالب مطمئن مثل JSON Array با ساختار نوع‌دار یا Length-prefix استفاده می‌کنم. زمان و اندازه خروجی O(n) و فضای پشته O(h) است. ورودی ناقص یا Token اضافه را نامعتبر می‌دانم.

**Example** درخت 1 که فقط چپ 2 دارد به [1,2,null,null,null] و درخت با فقط راست 2 به [1,null,2,null,null] تبدیل می‌شود؛ ساختارشان قابل تشخیص است.

**Follow-up questions** #379 چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟ · #378 چطور قطر یک درخت دودویی را محاسبه کنیم؟

## 381. How do you count islands in a grid?

چطور تعداد جزیره‌ها را در یک ماتریس بشماریم؟

> مسئله Number of Islands یک مسئله Connected Components روی Grid است. همه خانه‌ها را پیمایش می‌کنم و هرگاه خانه زمینِ بازدیدنشده ببینم، شمارنده جزیره را یک واحد زیاد و BFS یا DFS را از همان خانه آغاز می‌کنم. تمام همسایه‌های معتبر زمینی را علامت می‌زنم تا هنگام پیمایش اصلی دوباره شمرده نشوند. با همسایگی چهارجهتی، هر خانه حداکثر یک بار کشف می‌شود؛ زمان O(mn) و فضای بدترین حالت Queue/Stack یا visited برابر O(mn) است. اگر اجازه تغییر ورودی داشته باشم می‌توانم زمین بازدیدشده را درجا علامت بزنم، اما فضای پشته همچنان ممکن است بزرگ باشد. قرارداد چهار یا هشت همسایه باید روشن باشد.

**Example** در [[1,0],[0,1]] با همسایگی چهارجهتی دو جزیره وجود دارد؛ با همسایگی قطری، همین Grid یک جزیره است.

```js
function countIslands(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const a = grid.map(row => row.slice());
  const m = a.length, n = a[0].length;
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (a[r][c] !== 1) continue;
      count++;
      const queue = [[r, c]];
      a[r][c] = 0;
      for (let head = 0; head < queue.length; head++) {
        const [x, y] = queue[head];
        for (const [dx, dy] of [[1,0], [-1,0], [0,1], [0,-1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= m || ny >= n || a[nx][ny] !== 1) continue;
          a[nx][ny] = 0;
          queue.push([nx, ny]);
        }
      }
    }
  }
  return count;
}
```

**Follow-up questions** #382 چطور گراف دارای چرخه را کپی کنیم؟ · #383 چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟

## 382. How do you clone a graph with cycles?

چطور گراف دارای چرخه را کپی کنیم؟

> برای Clone کردن Graph با چرخه، یک Map از Node اصلی به Clone نگه می‌دارم و با DFS یا BFS پیمایش می‌کنم. وقتی برای اولین بار به Node می‌رسم، Clone شامل مقدار و لیست همسایه خالی را ایجاد و بلافاصله در Map ثبت می‌کنم. سپس همسایه‌ها را Clone می‌کنم و Referenceهای نسخه جدید را به لیست Clone اضافه می‌کنم. اگر Node قبلاً ثبت شده باشد، همان Clone را استفاده می‌کنم تا چرخه و اشتراک ساختار حفظ شود. با Adjacency List، زمان O(V+E)، فضای نگاشت O(V) و فضای Graph خروجی O(V+E) است. اگر گراف disconnected باشد، از هر ریشه موردنیاز شروع می‌کنم.

**Example** در A↔B هنگام Clone کردن B، همسایه A از قبل در Map ثبت شده است؛ بنابراین به Clone موجود A وصل می‌شود و Loop بی‌نهایت رخ نمی‌دهد.

**Follow-up questions** #383 چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟ · #384 چطور چرخه گراف بدون جهت را پیدا کنیم؟

## 383. How do you detect a cycle in a directed graph?

چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟

> برای تشخیص Cycle در Graph جهت‌دار از DFS سه‌رنگ استفاده می‌کنم. White یعنی بازدید نشده، Gray یعنی روی مسیر فعال DFS و Black یعنی تمام یال‌های خروجی آن پردازش شده‌اند. وقتی یالی به Gray برسد، یک Back Edge به Ancestor روی همان مسیر وجود دارد و چرخه قطعی است. رسیدن به Black چرخه را ثابت نمی‌کند. برای پوشش گراف disconnected از هر White شروع می‌کنم. زمان O(V+E) و فضای O(V) است. روش Kahn نیز با In-degree و Queue کار می‌کند؛ اگر بعد از پردازش تمام گره‌های ممکن، گره باقی بماند Cycle وجود دارد. DFS برای تشخیص مسیر چرخه و Kahn برای ترتیب Jobهای مجاز مفید است.

**Example** در A→B→C→A، هنگام بررسی یال C→A، گره A هنوز Gray است. در گراف A→C و B→C، رسیدن دوباره به C پردازش‌شده الزاماً چرخه نیست.

```js
function directedCycle(graph) {
  const color = Array(graph.length).fill(0);
  function visit(u) {
    color[u] = 1;
    for (const v of graph[u]) {
      if (color[v] === 1) return true;
      if (color[v] === 0 && visit(v)) return true;
    }
    color[u] = 2;
    return false;
  }
  for (let i = 0; i < graph.length; i++) {
    if (color[i] === 0 && visit(i)) return true;
  }
  return false;
}
```

**Follow-up questions** #384 چطور چرخه گراف بدون جهت را پیدا کنیم؟ · #382 چطور گراف دارای چرخه را کپی کنیم؟

## 384. How do you detect a cycle in an undirected graph?

چطور چرخه گراف بدون جهت را پیدا کنیم؟

> در Graph بدون جهت می‌توان از DFS با Parent Tracking یا Union-Find استفاده کرد. در DFS اگر به همسایه‌ای برسیم که قبلاً بازدید شده و همان Parent نیست، یک مسیر جایگزین بسته شده و Cycle داریم. برای پردازش یال‌ها با DSU، ابتدا هر Vertex مؤلفه مستقل است؛ برای هر Edge، اگر find(u)==find(v) باشد دو رأس قبلاً در یک مؤلفه‌اند و یال جدید چرخه می‌سازد، وگرنه union انجام می‌دهم. DFS زمان O(V+E) و DSU با Path Compression و Union by Rank زمان سرشکن نزدیک خطی و فضای O(V) دارد. برای Self-loop یا یال موازی نیز تعریف Cycle گراف را در نظر می‌گیرم.

**Example** پس از اتصال A-B و B-C، هر سه در یک مؤلفه‌اند. اضافه شدن Edge A-C یک Cycle مثلثی ایجاد می‌کند.

**Follow-up questions** #383 چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟ · #385 چطور تشخیص دهیم یک گراف دوبخشی است؟

## 385. How do you test whether a graph is bipartite?

چطور تشخیص دهیم یک گراف دوبخشی است؟

> Graph دوبخشی را می‌توان با دو رنگ طوری رنگ‌آمیزی کرد که هر Edge بین دو رنگ متفاوت باشد. در BFS یا DFS از هر Vertex رنگ‌نشده شروع و رنگ صفر می‌دهم. برای هر Edge، اگر همسایه رنگ ندارد رنگ مخالف می‌گیرد؛ اگر رنگ دارد و با رنگ گره جاری برابر است، گراف bipartite نیست. این شرط معادل نبود چرخه فرد در Graph بدون جهت است. تمام مؤلفه‌ها باید بررسی شوند و Self-loop بلافاصله نامعتبر است. زمان O(V+E) و فضای O(V) است.

**Example** در مثلث A-B-C-A اگر A رنگ 0 و B رنگ 1 باشد، C باید هم مخالف B و هم مخالف A باشد که ممکن نیست؛ نتیجه false است.

**Follow-up questions** #384 چطور چرخه گراف بدون جهت را پیدا کنیم؟ · #383 چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟

## 386. How does union by rank improve disjoint sets?

Union by Rank چه کمکی به Disjoint Set می‌کند؟

> Disjoint Set Union مجموعه‌ها را به شکل درخت‌های Parent نگه می‌دارد. find نماینده مجموعه را پیدا و با Path Compression، گره‌های مسیر را به ریشه نزدیک می‌کند. در Union by Rank ریشه کم‌رتبه را زیر ریشه پررتبه می‌گذارم؛ اگر رتبه برابر باشد یکی ریشه می‌شود و Rank آن افزایش می‌یابد. این کار از ساخت زنجیره‌های بلند در Unionهای پی‌درپی جلوگیری می‌کند. با ترکیب دو بهینه‌سازی، برای m عملیات روی n عضو هزینه سرشکن O(alpha(n)) در هر عملیات و فضای O(n) است که alpha تابع معکوس Ackermann و در عمل بسیار کوچک است. Rank دقیقاً تعداد Nodeها نیست؛ برای Union by Size اندازه مجموعه را جدا نگه می‌دارم.

**Example** وقتی دو مجموعه بزرگ با Rankهای متفاوت ادغام می‌شوند، ریشه کم‌رتبه زیر ریشه پررتبه می‌رود. find بعدی روی اعضای عمیق، مسیر آن‌ها را کوتاه می‌کند.

```js
class DisjointSets {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    let x = this.find(a), y = this.find(b);
    if (x === y) return false;
    if (this.rank[x] < this.rank[y]) [x, y] = [y, x];
    this.parent[y] = x;
    if (this.rank[x] === this.rank[y]) this.rank[x]++;
    return true;
  }
}
```

**Follow-up questions** #385 چطور تشخیص دهیم یک گراف دوبخشی است؟ · #387 Kruskal چطور درخت پوشای کمینه می‌سازد؟

## 387. How does Kruskal build a minimum spanning tree?

Kruskal چطور درخت پوشای کمینه می‌سازد؟

> Kruskal برای Minimum Spanning Tree در Graph بدون جهت وزن‌دار، ابتدا یال‌ها را بر اساس وزن صعودی مرتب می‌کند. هر Vertex ابتدا یک مؤلفه مستقل است؛ یال کم‌وزن را فقط وقتی می‌پذیرم که دو سر آن در دو مؤلفه متفاوت باشند و سپس Union انجام می‌دهم. این شرط از Cycle جلوگیری می‌کند. وقتی V−1 یال انتخاب شد، برای گراف متصل MST کامل است. در Graph disconnected نتیجه Minimum Spanning Forest است. بر اساس Cut Property انتخاب یال سبک عبوری از بین مؤلفه‌ها امن است، حتی اگر وزن منفی باشد. زمان اصلی O(E log E)، فضای DSU برابر O(V) و نگهداری یال‌ها O(E) است.

**Example** در مثلث با وزن‌های 1،2 و5، دو یال 1 و2 انتخاب می‌شوند و یال 5 چرخه می‌سازد؛ هزینه MST برابر 3 است. کد DisjointSets در سؤال #386 تعریف شده است.

```js
// Uses DisjointSets from question #386.
function kruskal(vertexCount, edges) {
  const sets = new DisjointSets(vertexCount);
  const selected = [];
  let cost = 0;
  for (const [u, v, weight] of [...edges].sort((a, b) => a[2] - b[2])) {
    if (!sets.union(u, v)) continue;
    selected.push([u, v, weight]);
    cost += weight;
    if (selected.length === vertexCount - 1) break;
  }
  return { edges: selected, cost, connected: vertexCount <= 1 || selected.length === vertexCount - 1 };
}
```

**Follow-up questions** #386 Union by Rank چه کمکی به Disjoint Set می‌کند؟ · #388 چطور کوتاه‌ترین مسیر را در گراف با یال منفی پیدا کنیم؟

## 388. How do you find shortest paths with negative edges?

چطور کوتاه‌ترین مسیر را در گراف با یال منفی پیدا کنیم؟

> برای Shortest Path از یک مبدأ در Graph دارای وزن منفی از Bellman-Ford استفاده می‌کنم. فاصله مبدأ صفر و سایر رأس‌ها Infinity است. تمام یال‌ها را حداکثر V−1 بار Relax می‌کنم؛ اگر در یک دور هیچ بهبودی رخ ندهد زود توقف ممکن است. در نبود Negative Cycle قابل رسیدن، کوتاه‌ترین مسیر ساده حداکثر V−1 Edge دارد و این تعداد دور کافی است. اگر پس از آن هنوز یالی با مبدأ قابل دسترسی فاصله را کمتر کند، چرخه منفی قابل دسترسی وجود دارد و برای رأس‌های متأثر کمترین فاصله متناهی تعریف نمی‌شود. زمان O(VE) و فضای فاصله O(V) است.

**Example** اگر A→B هزینه 6، B→C هزینه -5 و A→C هزینه 2 داشته باشد، مسیر A→B→C با هزینه 1 بهترین است. Dijkstra با وزن منفی تضمین ندارد.

```js
function bellmanFord(vertexCount, edges, start) {
  const dist = Array(vertexCount).fill(Infinity);
  dist[start] = 0;
  for (let i = 0; i < vertexCount - 1; i++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] === Infinity || dist[u] + w >= dist[v]) continue;
      dist[v] = dist[u] + w;
      changed = true;
    }
    if (!changed) break;
  }
  const negativeCycle = edges.some(([u, v, w]) =>
    dist[u] !== Infinity && dist[u] + w < dist[v]
  );
  return { dist, negativeCycle }; // Distances affected by a negative cycle are not valid.
}
```

**Follow-up questions** #389 چطور فاصله هر گره را از نزدیک‌ترین مبدأ محاسبه کنیم؟ · #387 Kruskal چطور درخت پوشای کمینه می‌سازد؟

## 389. How do you find distances from multiple sources?

چطور فاصله هر گره را از نزدیک‌ترین مبدأ محاسبه کنیم؟

> برای Multi-source Shortest Path در Graph بدون وزن، همه منابع را هم‌زمان با فاصله صفر در Queue اولیه BFS قرار می‌دهم. هر Vertex در اولین کشف فاصله یکی بیشتر از گره قبلی می‌گیرد. چون BFS سطح‌به‌سطح پیش می‌رود، اولین فاصله تخصیص‌یافته کمترین فاصله به هرکدام از منابع است؛ نیاز نیست BFS جدا برای هر مبدأ اجرا شود. برای Vertex غیرقابل دسترسی Infinity یا -1 قرار می‌دهم. زمان O(V+E) و فضای O(V) است؛ برای وزن نامنفی متفاوت از Multi-source Dijkstra با Heap اولیه منابع استفاده می‌کنم.

**Example** برای یک شهر به شکل Grid که چند بیمارستان در آن وجود دارد، همه بیمارستان‌ها را با فاصله صفر وارد Queue می‌کنم تا فاصله نزدیک‌ترین بیمارستان برای هر خانه به دست آید.

**Follow-up questions** #388 چطور کوتاه‌ترین مسیر را در گراف با یال منفی پیدا کنیم؟ · #387 Kruskal چطور درخت پوشای کمینه می‌سازد؟

## 390. How do you implement autocomplete with a trie?

چطور قابلیت Autocomplete را با Trie پیاده کنیم؟

> Trie یک Tree پیشوندی است که هر Edge نماینده نویسه و هر Node نماینده Prefix است و Marker پایان واژه دارد. برای Insert، مسیر حروف را پیمایش و Node ناموجود می‌سازم. برای Autocomplete ابتدا در O(L) زمان به پایان Prefix طول L می‌رسم و سپس زیردرخت آن را با DFS یا Priority Queue برای تولید پیشنهاد پیمایش می‌کنم. هزینه خروجی به تعداد Nodeهای پیمایش‌شده و طول پیشنهادها وابسته است. برای Data بزرگ، می‌توان Top K پرتکرار را در هر Prefix ذخیره و هنگام Update نگهداری کرد. فضای Trie به تعداد Nodeها و روش نگهداری فرزندان وابسته است؛ فشرده‌سازی Radix Trie حافظه را کاهش می‌دهد. در بدترین حالت تعداد Nodeها به مجموع طول کلمات محدود است.

**Example** برای کلمات cat، car و dog، Prefix ca به Node مشترک می‌رسد و پیشنهادهای cat و car تولید می‌شوند. اگر Prefix ناموجود باشد، نتیجه خالی است.

**Follow-up questions** #380 چطور درخت دودویی را بدون ابهام Serialize کنیم؟ · #379 چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟

## 391. How do you check whether two strings are anagrams?

چطور بررسی کنیم دو رشته Anagram هستند؟

> دو رشته Anagram هستند اگر بعد از Normalization طبق قرارداد، فراوانی همه نویسه‌ها دقیقاً برابر باشد. ابتدا طول‌ها را بر اساس واحد نویسه انتخابی مقایسه می‌کنم. سپس Map فراوانی رشته اول را می‌سازم و در رشته دوم شمارنده همان نویسه را کاهش می‌دهم. اگر نویسه در Map وجود نداشته باشد یا شمارنده منفی شود، پاسخ false است؛ در پایان همه شمارنده‌ها باید صفر باشند. زمان مورد انتظار O(n+m) و فضا O(k) برای نویسه‌های متمایز است. برای الفبای محدود می‌توان Array ثابت استفاده کرد. Case، فاصله، Unicode Normalization و Grapheme باید مطابق تعریف مسئله باشند.

**Example** listen و silent دارای فراوانی برابرند و Anagram هستند. aab و abb با طول یکسان Anagram نیستند چون فراوانی a متفاوت است.

**Follow-up questions** #399 چطور بررسی کنیم رشته را می‌توان با واژه‌های فرهنگ لغت بخش‌بندی کرد؟ · #392 الگوریتم KMP چطور از پیمایش دوباره متن جلوگیری می‌کند؟

## 392. How does KMP avoid rescanning text?

الگوریتم KMP چطور از پیمایش دوباره متن جلوگیری می‌کند؟

> KMP برای یافتن Pattern در Text، آرایه LPS یا Prefix Function می‌سازد که برای هر پیشوند الگو طول بلندترین Prefix Proper را که Suffix همان بخش هم هست مشخص می‌کند. هنگام تطابق، هر دو اشاره‌گر Text و Pattern جلو می‌روند. در Mismatch اگر j>0 باشد به‌جای عقب بردن متن، j=LPS[j−1] می‌شود تا بخشی از تطابق که هنوز قابل استفاده است حفظ شود. اگر j صفر باشد اندیس Text جلو می‌رود. ساخت LPS در O(m) و جست‌وجو O(n) است؛ فضای کمکی O(m). پس از Match کامل می‌توان j را با LPS تنظیم کرد تا Matchهای هم‌پوشان هم پیدا شوند.

**Example** برای Pattern=abab، LPS برابر [0,0,1,2] است. در Text='ababab'، Matchها در اندیس‌های 0 و2 پیدا می‌شوند.

```js
function kmpMatches(text, pattern) {
  if (!pattern.length) return [];
  const lps = Array(pattern.length).fill(0);
  for (let i = 1, j = 0; i < pattern.length;) {
    if (pattern[i] === pattern[j]) lps[i++] = ++j;
    else if (j > 0) j = lps[j - 1];
    else i++;
  }
  const matches = [];
  for (let i = 0, j = 0; i < text.length;) {
    if (text[i] === pattern[j]) {
      i++; j++;
      if (j === pattern.length) {
        matches.push(i - j);
        j = lps[j - 1];
      }
    } else if (j > 0) j = lps[j - 1];
    else i++;
  }
  return matches;
}
```

**Follow-up questions** #391 چطور بررسی کنیم دو رشته Anagram هستند؟ · #393 چطور بلندترین زیررشته متقارن را پیدا کنیم؟

## 393. How do you find the longest palindromic substring?

چطور بلندترین زیررشته متقارن را پیدا کنیم؟

> برای بلندترین Palindromic Substring از Expand Around Center استفاده می‌کنم. هر Palindrome یا طول فرد و مرکز یک حرف دارد یا طول زوج و مرکز بین دو حرف. برای هر اندیس هر دو مرکز را بررسی می‌کنم و تا زمانی که مرزها داخل رشته و نویسه‌های دو طرف برابر باشند، آن‌ها را گسترش می‌دهم. بهترین بازه معتبر را نگه می‌دارم. تعداد مرکزها O(n) و گسترش هر مرکز در بدترین حالت O(n) است، پس زمان O(n²) و فضای O(1) اضافه است. الگوریتم Manacher برای زمان خطی وجود دارد ولی پیاده‌سازی پیچیده‌تری دارد. این مسئله Substring است و عناصر باید پیوسته باشند.

**Example** در cbbd، مرکز زوج بین دو b طول 2 می‌دهد و جواب bb است. در babad، bab یا aba هر دو جواب طول 3 معتبرند.

**Follow-up questions** #395 چطور بلندترین زیردنباله مشترک دو رشته را پیدا کنیم؟ · #396 چطور طول بلندترین زیردنباله صعودی را در O(n log n) پیدا کنیم؟

## 394. How do you find edit distance?

چطور Edit Distance دو رشته را حساب کنیم؟

> Edit Distance با عملیات درج، حذف و جایگزینی با هزینه واحد را با DP حل می‌کنم. dp[i][j] کمترین هزینه تبدیل i نویسه اول A به j نویسه اول B است. پایه dp[i][0]=i و dp[0][j]=j. اگر حروف پایانی برابر باشند از dp[i−1][j−1] استفاده می‌کنم؛ در غیر این صورت یک به کمینه حذف، درج و جایگزینی اضافه می‌شود. هر زیرمسئله به پیشوندهای کوچک‌تر وابسته است. زمان O(mn) و فضای جدول کامل O(mn) است؛ برای فقط فاصله می‌توان با دو سطر فضا را O(min(m,n)) کرد. برای بازسازی خود عملیات جدول یا روش بازسازی مناسب لازم است.

**Example** تبدیل cat به cut فقط جایگزینی a با u دارد، پس فاصله 1 است. تبدیل رشته خالی به abc به سه درج نیاز دارد.

```js
function editDistance(a, b) {
  if (a.length < b.length) [a, b] = [b, a];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      curr[j] = a[i - 1] === b[j - 1]
        ? prev[j - 1]
        : 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
    }
    prev = curr;
  }
  return prev[b.length];
}
```

**Follow-up questions** #393 چطور بلندترین زیررشته متقارن را پیدا کنیم؟ · #395 چطور بلندترین زیردنباله مشترک دو رشته را پیدا کنیم؟

## 395. How do you find a longest common subsequence?

چطور بلندترین زیردنباله مشترک دو رشته را پیدا کنیم؟

> Longest Common Subsequence بلندترین ترتیب مشترک است که لازم نیست حروف مجاور باشند اما ترتیب نسبی حفظ می‌شود. dp[i][j] طول جواب برای پیشوندهای A و B است. اگر دو نویسه انتهایی برابر باشند، dp[i][j]=1+dp[i−1][j−1]؛ در غیر این صورت یکی از دو انتها را حذف و بیشینه dp[i−1][j] و dp[i][j−1] را انتخاب می‌کنم. پایه رشته خالی صفر است. زمان O(mn)، فضای جدول کامل O(mn) و در حالت فقط طول O(min(m,n)) با دو سطر قابل دستیابی است. برای بازسازی دنباله، از جدول عقب‌گرد می‌کنم. LCS با Longest Common Substring که پیوستگی می‌خواهد متفاوت است.

**Example** برای abcde و ace، دنباله مشترک ace طول 3 دارد، در هر دو رشته با ترتیب درست ولی در abcde غیرپیوسته قرار گرفته است.

```js
function lcsLength(a, b) {
  if (a.length < b.length) [a, b] = [b, a];
  let prev = Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const curr = Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      curr[j] = a[i - 1] === b[j - 1]
        ? 1 + prev[j - 1]
        : Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return prev[b.length];
}
```

**Follow-up questions** #396 چطور طول بلندترین زیردنباله صعودی را در O(n log n) پیدا کنیم؟ · #393 چطور بلندترین زیررشته متقارن را پیدا کنیم؟

## 396. How do you find the longest increasing subsequence in O(n log n)?

چطور طول بلندترین زیردنباله صعودی را در O(n log n) پیدا کنیم؟

> برای طول Longest Increasing Subsequence یک Array به نام tails نگه می‌دارم که tails[len−1] کوچک‌ترین مقدار پایانی ممکن برای یک زیردنباله صعودی اکیداً با طول len است. هر عنصر x را با Lower Bound در tails جست‌وجو می‌کنم؛ اگر بزرگ‌تر از همه باشد Append وگرنه اولین مقدار >=x را Replace می‌کنم تا شانس گسترش آینده بیشتر شود. طول tails در پایان LIS است. زمان O(n log n) و فضای O(n) است. برای زیردنباله non-decreasing از Upper Bound استفاده می‌شود. خود tails لزوماً یک زیردنباله واقعی از ورودی نیست؛ برای بازسازی، predecessor و اندیس انتهای هر طول را ذخیره می‌کنم.

**Example** در [3,1,2,2,5]، tails نهایی [1,2,5] و طول صعودی اکید 3 است؛ تکرار 2 طول را افزایش نمی‌دهد.

```js
function lis(a){
  const tails=[]
  for(const x of a){
    let l=0,r=tails.length
    while(l<r){
      const m=Math.floor((l+r)/2)
      if(tails[m]<x) l=m+1
      else r=m
    }
    tails[l]=x
  }
  return tails.length
}
```

**Follow-up questions** #395 چطور بلندترین زیردنباله مشترک دو رشته را پیدا کنیم؟ · #393 چطور بلندترین زیررشته متقارن را پیدا کنیم؟

## 397. How do you solve zero-one knapsack with one array?

چطور کوله‌پشتی صفر و یک را با یک آرایه حل کنیم؟

> در 0/1 Knapsack هر کالا با وزن w و سود v حداکثر یک بار انتخاب می‌شود و هدف بیشینه سود با ظرفیت W است. dp[c] را بهترین سود قابل دستیابی با ظرفیت حداکثر c تعریف و ابتدا صفر می‌کنم. برای هر کالا، ظرفیت را از W تا w به صورت نزولی طی می‌کنم و dp[c]=max(dp[c],dp[c−w]+v) قرار می‌دهم. پیمایش نزولی باعث می‌شود dp[c−w] از مرحله قبل باشد و همان کالا دوباره استفاده نشود؛ پیمایش صعودی برای مدل Unbounded مناسب است. زمان O(nW)، فضای O(W) و هزینه نسبت به مقدار عددی W شبه‌چندجمله‌ای است. برای ظرفیت بسیار بزرگ باید روش‌هایی مثل DP برحسب سود، Meet-in-the-middle یا تقریب بررسی شوند.

**Example** با یک کالای وزن2 و سود3 و ظرفیت4، جواب 3 است. اگر ظرفیت صعودی به‌روز شود ممکن است همان کالا دوبار و جواب اشتباه 6 شود.

```js
function zeroOneKnapsack(items, capacity) {
  if (!Number.isInteger(capacity) || capacity < 0) {
    throw new RangeError("Invalid capacity");
  }
  const dp = Array(capacity + 1).fill(0);
  for (const [weight, value] of items) {
    if (!Number.isInteger(weight) || weight <= 0) {
      throw new RangeError("Weight must be a positive integer");
    }
    for (let c = capacity; c >= weight; c--) {
      dp[c] = Math.max(dp[c], dp[c - weight] + value);
    }
  }
  return dp[capacity];
}
```

**Follow-up questions** #398 چطور مسئله House Robber را حل کنیم؟ · #396 چطور طول بلندترین زیردنباله صعودی را در O(n log n) پیدا کنیم؟

## 398. How do you solve the house robber problem?

چطور مسئله House Robber را حل کنیم؟

> در House Robber انتخاب دو خانه مجاور مجاز نیست. dp[i] بهترین سود از اولین i خانه است. در خانه جاری یا آن را رد می‌کنم و بهترین جواب قبلی dp[i−1] می‌ماند، یا آن را انتخاب می‌کنم و ارزشش را با dp[i−2] جمع می‌کنم. هر مرحله بیشینه این دو انتخاب را می‌گیرد. فقط دو مقدار قبلی لازم‌اند، بنابراین زمان O(n) و فضای O(1) است. حالت پایه آرایه خالی صفر و در صورت مجاز بودن عدم انتخاب، مقدار منفی را انتخاب نمی‌کنم. اگر خانه‌ها حلقوی باشند، دو حالت حذف خانه اول/آخر را جدا حل می‌کنم.

**Example** در [2,7,9,3,1] انتخاب خانه‌های با ارزش 2،9 و1 سود 12 دارد و دو خانه انتخابی مجاور نیستند.

```js
function houseRobber(a) {
  let prev2 = 0, prev1 = 0;
  for (const value of a) {
    const current = Math.max(prev1, prev2 + value);
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}
```

**Follow-up questions** #397 چطور کوله‌پشتی صفر و یک را با یک آرایه حل کنیم؟ · #399 چطور بررسی کنیم رشته را می‌توان با واژه‌های فرهنگ لغت بخش‌بندی کرد؟

## 399. How do you decide whether a string can be segmented into words?

چطور بررسی کنیم رشته را می‌توان با واژه‌های فرهنگ لغت بخش‌بندی کرد؟

> در Word Break، dp[i] مشخص می‌کند آیا پیشوند s[0..i) با واژه‌های Dictionary قابل تقسیم است. dp[0]=true. برای هر i، هر نقطه برش j<i را بررسی می‌کنم؛ اگر dp[j] معتبر و s[j..i) یکی از واژه‌ها باشد، dp[i]=true. برای Lookup از Set و برای کاهش تعداد برش‌ها از حداکثر طول واژه یا Trie استفاده می‌کنم. تعداد انتقال حالت‌ها در روش ساده O(n²) است، اما هزینه ساخت Substring و Hash در JS می‌تواند هزینه واقعی را بیشتر کند. با Trie و طول حداکثر L می‌توان تا O(nL) کار انجام داد. فضای dp برابر O(n) به علاوه Dictionary است.

**Example** برای s=bookcase و واژه‌های book و case، ابتدا dp[4] و بعد dp[8] برابر true می‌شوند. برای bookdog با همان Dictionary نتیجه false است.

```js
function wordBreak(s, words) {
  const dictionary = new Set(words.filter(word => word.length > 0));
  let maxLength = 0;
  for (const word of dictionary) maxLength = Math.max(maxLength, word.length);
  const dp = Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = Math.max(0, i - maxLength); j < i; j++) {
      if (dp[j] && dictionary.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}
```

**Follow-up questions** #391 چطور بررسی کنیم دو رشته Anagram هستند؟ · #398 چطور مسئله House Robber را حل کنیم؟

## 400. How do you generate permutations without duplicate output?

چطور جایگشت‌ها را بدون تولید جواب تکراری بسازیم؟

> برای تولید Permutation یکتا با عناصر تکراری، ابتدا Array را مرتب می‌کنم و Backtracking با مسیر Current و Array نشانگر Used انجام می‌دهم. در هر سطح هر اندیس استفاده‌نشده را در نظر می‌گیرم؛ اگر مقدار با نسخه قبلی برابر باشد ولی نسخه قبلی هنوز استفاده نشده باشد، این انتخاب را رد می‌کنم. این قانون اجازه می‌دهد تنها یک ترتیب کانونی از عناصر مساوی در هر سطح ساخته شود. وقتی مسیر به طول n رسید، کپی آن را به خروجی می‌دهم. اگر U تعداد جایگشت یکتا باشد، هزینه حداقل Omega(U×n) برای تولید خروجی و فضای اضافی مسیر و Used برابر O(n) است. Sort هم O(n log n) هزینه دارد. برای این پیاده‌سازی با بررسی n اندیس در هر سطح، حد بالای محافظه‌کارانه O(n²U) است و وقتی همه عناصر یکتا هستند O(n·n!) و فضای خروجی O(nU) دارد.

**Example** برای [1,1,2] تنها سه جایگشت [1,1,2]، [1,2,1] و [2,1,1] تولید می‌شوند؛ دو 1 با تعویض هویت اندیس نباید نتیجه جدید بسازند.

```js
function uniquePermutations(values) {
  const a = [...values].sort((x, y) => x - y);
  const used = Array(a.length).fill(false), path = [], result = [];
  function backtrack() {
    if (path.length === a.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < a.length; i++) {
      if (used[i] || (i > 0 && a[i] === a[i - 1] && !used[i - 1])) continue;
      used[i] = true;
      path.push(a[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }
  backtrack();
  return result;
}
```

**Follow-up questions** #399 چطور بررسی کنیم رشته را می‌توان با واژه‌های فرهنگ لغت بخش‌بندی کرد؟ · #398 چطور مسئله House Robber را حل کنیم؟

## 401. How do you maintain the running median?

چطور میانه اعداد یک جریان پیوسته را نگه داریم؟

> برای Running Median دو Heap نگه می‌دارم؛ Max Heap برای نیمه کوچک‌تر و Min Heap برای نیمه بزرگ‌تر. ناوردا این است که اندازه نیمه پایین برابر یا یک عضو بیشتر از بالا باشد و ریشه پایین از ریشه بالا بزرگ‌تر نباشد. عدد جدید را براساس مقایسه با ریشه پایین وارد Heap مناسب می‌کنم و اگر اختلاف اندازه خارج از حد شد یک ریشه به Heap دیگر منتقل می‌کنم. برای تعداد فرد میانه ریشه پایین و برای تعداد زوج میانگین دو ریشه است. درج O(log n)، خواندن میانه O(1)، حافظه O(n) و ورودی خالی نیازمند نتیجه مشخص مانند null است. برای Stream نامحدود با حافظه محدود میانه تقریبی بررسی می‌شود.

**Example** با ورود 5،2،10،4، نیمه پایین [2,4] و نیمه بالا [5,10] است، پس میانه (4+5)/2 برابر 4.5 می‌شود. کد Heap مورد استفاده در سؤال #040 تعریف شده است.

```js
// Uses AlgoHeap from question #040.
class RunningMedian {
  constructor() {
    this.lower = new AlgoHeap((a, b) => b - a);
    this.upper = new AlgoHeap();
  }
  add(value) {
    if (!this.lower.size || value <= this.lower.peek()) this.lower.push(value);
    else this.upper.push(value);
    if (this.lower.size > this.upper.size + 1) this.upper.push(this.lower.pop());
    else if (this.upper.size > this.lower.size) this.lower.push(this.upper.pop());
  }
  median() {
    if (!this.lower.size) return null;
    if (this.lower.size > this.upper.size) return this.lower.peek();
    return this.lower.peek() / 2 + this.upper.peek() / 2;
  }
}
```

**Follow-up questions** #040 ده مقدار بزرگ‌تر از جریان چند میلیون عدد را چگونه نگه داریم؟

## 1986. How do O(n) and O(log n) time complexity differ?

پیچیدگی زمانی O(n) و O(log n) چه تفاوتی دارد؟

> Big-O رشد هزینه الگوریتم را نسبت به اندازه ورودی در حد بالا مدل می‌کند و مستقل از سرعت ماشین بیان می‌شود؛ ثابت‌ها و ترم‌های کم‌مرتبه در تحلیل مجانبی کنار می‌روند. در O(n)، هر بار دو برابر شدن ورودی معمولاً تعداد عملیات را متناسب افزایش می‌دهد، مثل Linear Search. در O(log n)، مسئله در هر مرحله با نسبت ثابتی کوچک می‌شود، مثل Binary Search روی Array مرتب؛ دو برابر شدن n تقریباً فقط یک مرحله اضافه می‌کند. زمان و فضای الگوریتم را جدا و برای بهترین، میانگین یا بدترین حالت مشخص می‌کنم. Big-O به‌تنهایی زمان واقعی، I/O، Locality و اندازه کوچک ورودی را تعیین نمی‌کند.

**Example** در ورودی یک میلیون عنصر، Linear Search حداکثر حدود یک میلیون مقایسه و Binary Search حدود ۲۰ مقایسه دارد. اگر آرایه نا‌مرتب باشد، هزینه آماده‌سازی هم باید حساب شود.

**Follow-up** Big O، time complexity، space complexity، binary search.

**کلیدواژه‌ها** Big O، time complexity، space complexity، binary search

## 1987. How do arrays, linked lists, stacks and queues differ?

تفاوت Array، Linked List، Stack و Queue چیست و کجا استفاده می‌شوند؟

> Array داده را با ترتیب و دسترسی اندیسی معمولاً ثابت نگه می‌دارد و برای Random Access خوب است؛ درج یا حذف وسط می‌تواند O(n) جابه‌جایی داشته باشد و Append در Dynamic Array معمولاً Amortized O(1) است. Linked List گره‌ها را با Reference پیوند می‌دهد؛ دسترسی به اندیس O(n) و درج/حذف کنار گره شناخته‌شده طبق نوع List می‌تواند O(1) باشد. Stack یک قرارداد LIFO برای Undo و DFS و Queue قرارداد FIFO برای BFS و Job است؛ هر دو را می‌توان با Array یا List مناسب پیاده کرد. در JS، Queue با shift مکرر ممکن است پرهزینه شود؛ از اندیس سر، Deque یا Ring Buffer استفاده می‌کنم.

**Example** برای Undo از Stack و برای صف اجرای Job به ترتیب ورود از Queue استفاده می‌کنم. برای دسترسی دقیق به عضو شماره 100، Array مناسب‌تر از پیمایش Linked List است.

**Follow-up** Array، Linked List، Stack، Queue، FIFO، LIFO.

**کلیدواژه‌ها** Array، Linked List، Stack، Queue، FIFO، LIFO

## 1988. How do you count element frequencies in linear time?

چطور تعداد تکرار هر عنصر در آرایه را بدون حلقهٔ تو‌در‌تو محاسبه می‌کنی؟

> با یک Hash Map از مقدار به Count شروع می‌کنم و ورودی را فقط یک بار می‌خوانم. برای هر عنصر x مقدار counts[x] را برابر مقدار قبلی به‌علاوه یک، یا در نبود آن یک قرار می‌دهم. به این ترتیب حلقه داخلی برای شمارش هر عنصر حذف می‌شود. اگر m تعداد عناصر یکتا و n تعداد کل عناصر باشد، زمان مورد انتظار O(n) و فضای O(m) است. برای دامنه صحیح کوچک می‌توان Array فراوانی با اندازه دامنه به کار برد. در JavaScript Map انواع Key را مطابق رفتار Map مقایسه می‌کند؛ برای Objectهای دارای هویت متفاوت اما داده یکسان باید Key Canonical مانند ID معتبر تعیین کنم.

**Example** در [a,b,a,c] Map به صورت a→2، b→1 و c→1 ساخته می‌شود. پیدا کردن پرتکرارترین عضو با یک پیمایش O(m) روی شمارنده‌ها ممکن است.

**Follow-up** frequency map، counting، hash map، O(n).

**کلیدواژه‌ها** frequency map، counting، hash map، O(n)

## 2010. When should exact algorithms be replaced by heuristics or approximation?

یک مسئلهٔ مسیریابی پیچیده با محدودیت زمانی داری. چه زمانی حل دقیق را با Heuristic یا الگوریتم تقریبی عوض می‌کنی؟

> Exact Algorithm جواب بهینه یا اثبات درست بودن آن را طبق مدل مسئله ارائه می‌کند، در حالی که Heuristic معمولاً سریع‌تر و بدون تضمین بهینگی است. Approximation Algorithm در صورت وجود تحلیل معتبر می‌تواند نسبت یا حد خطای مشخص نسبت به جواب بهینه داشته باشد. ابتدا تابع هدف، Constraintهای سخت، اندازه Input، زمان در دسترس و کیفیت مطلوب را تعریف می‌کنم و با نمونه کوچک جواب دقیق خط مبنا می‌سازم. سپس Candidate را بر اساس کیفیت، p95/p99 اجرا، مصرف حافظه، رفتار ورودی خصمانه و قابلیت Fallback بررسی می‌کنم. Constraintهای غیرقابل نقض باید جداگانه اعتبارسنجی شوند و Heuristic نباید بدون شواهد به عنوان جواب قطعی گزارش شود.

**Example** در Route Planning با هزار توقف و بودجه ۲۰۰ms از Heuristic همراه Local Search و Deadline استفاده می‌کنم. نمونه‌های کوچک را با Solvers دقیق مقایسه و کیفیت مسیر و زمان را اندازه می‌گیرم.

**Follow-up** heuristic، approximation algorithm، optimization، quality gap.

**کلیدواژه‌ها** heuristic، approximation algorithm، optimization، quality gap

## 2011. How do you find the nearest K items at recommendation scale?

سرویس پیشنهاددهنده فقط به نزدیک‌ترین K نتیجه از صدها میلیون گزینه نیاز دارد. چطور راهبرد الگوریتمی انتخاب می‌کنی؟

> برای یافتن نزدیک‌ترین K نتیجه از بردارهای پرشمار، ابتدا معیار شباهت مثل Cosine یا Euclidean، ابعاد d، الگوی Update و Recall موردنیاز را مشخص می‌کنم. Exact Search با محاسبه فاصله تمام n بردار و نگهداری یک Heap اندازه K زمان تقریباً O(nd+n log(K+1)) و فضای خروجی/Heap O(K) دارد. برای ابعاد کم ممکن است ساختارهای فضایی مناسب باشند و برای ابعاد زیاد از Approximate Nearest Neighbor Index استفاده می‌کنم تا با پذیرش خطای Recall، Latency کمتر شود. ساخت و نگهداری Index، مصرف Memory، Filterهای Tenant، تازگی داده و rerank دقیق Candidateها را بررسی می‌کنم. کیفیت را با Ground Truth دقیق، Recall@K و p99 روی بار و داده واقعی می‌سنجم.

**Example** برای توصیه محصول، ابتدا روی نمونه Exact Search اجرا می‌کنم. سپس ANN را با K=20 و Candidateهای بیشتر برای Reranking می‌سنجم تا Recall و Latency مورد قبول پیدا شود.

**Follow-up** nearest neighbors، ANN، top K، vector search، recall.

**کلیدواژه‌ها** nearest neighbors، ANN، top K، vector search، recall

## 2045. How do you find the most frequent K keys in a massive or distributed stream?

برای یک stream شامل میلیاردها event، باید تعداد پرتکرارترین K شناسه را با محدودیت حافظه پیدا کنید. راه‌حل دقیق، تقریبی و مبتنی بر داده توزیع‌شده را مقایسه کنید و پیچیدگی هرکدام را بنویسید.

> برای Top K پرتکرار دقیق، ابتدا فرکانس هر یک از n رویداد را در HashMap با m کلید متمایز می‌شمارم؛ سپس روی m شمارنده، Min Heap اندازه K نگه می‌دارم. زمان مورد انتظار O(n+m log(K+1)) و فضای O(m+K) است. اگر Map در RAM جا نشود، Hash Partition روی Disk یا External Sort و تجمیع کلید را استفاده می‌کنم. برای تخمین، Count-Min Sketch با مصرف حافظه وابسته به حد خطا و اطمینان، فرکانس تقریبی ارائه می‌دهد و Space-Saving کاندیدهای Heavy Hitter را نگه می‌دارد. در سیستم توزیع‌شده Count را بر اساس Key جمع یا Sketchهایی با پارامتر و Hashهای هماهنگ Merge می‌کنم؛ Top K محلی به‌تنهایی Top K جهانی دقیق را تضمین نمی‌کند.

**Example** اگر یک Key در هر Worker رتبه K+1 داشته باشد اما در همه Workerها پرتکرار باشد، ممکن است در جمع جهانی نفر اول شود. برای نتیجه دقیق شمارش‌ها را جمع می‌کنم و بعد Heap سراسری می‌سازم.

**Follow-up** heavy hitters، top K frequency، Count Min Sketch، Space Saving، external sort.

**کلیدواژه‌ها** heavy hitters، top K frequency، Count Min Sketch، Space Saving، external sort

## 2046. How do Dijkstra, Bellman-Ford and Floyd-Warshall compare for shortest paths?

یک مسئله shortest path با وزن‌های غیرمنفی و سپس با وزن منفی دارید. انتخاب الگوریتم، محدودیت‌ها و پیچیدگی Dijkstra، Bellman-Ford و Floyd-Warshall را مقایسه کنید.

> Dijkstra برای Graph دارای وزن نامنفی، با انتخاب کمترین فاصله موقت از Priority Queue و Relax کردن یال‌ها Shortest Path یک مبدأ را محاسبه می‌کند. با Binary Heap و Adjacency List زمان معمول O((V+E) log V) و حافظه فاصله و صف وابسته به پیاده‌سازی است. Bellman-Ford تا V−1 دور همه Edgeها را Relax می‌کند و O(VE) زمان و O(V) فضای فاصله دارد؛ دور اضافه Negative Cycle قابل دسترسی را نشان می‌دهد. Floyd-Warshall با DP و ماتریس فاصله در O(V³) زمان و O(V²) فضا فاصله همه زوج‌ها را به دست می‌آورد و وزن منفی را در نبود چرخه منفی مؤثر پشتیبانی می‌کند. منفی شدن قطر ماتریس وجود چرخه منفی را نشان می‌دهد. نوع وزن، تعداد Queryها و چگالی Graph معیار انتخاب‌اند.

**Example** برای مسیریابی با هزینه مثبت و مبدأ واحد Dijkstra، برای هزینه منفی Bellman-Ford و برای فاصله همه زوج‌ها در Graph نسبتاً کوچک Floyd-Warshall را انتخاب می‌کنم.

**Follow-up** shortest path، Dijkstra، Bellman Ford، Floyd Warshall، negative cycle.

**کلیدواژه‌ها** shortest path، Dijkstra، Bellman Ford، Floyd Warshall، negative cycle

## 2059. How do you detect duplicate records that do not fit in RAM?

چطور رکوردهای تکراری را میان یک میلیارد رکورد که در RAM جا نمی‌شوند پیدا می‌کنید؟

> برای تشخیص دقیق Duplicate در داده‌ای که در RAM جا نمی‌شود، ابتدا ورودی را Stream و بر اساس Hash کلید به فایل‌های Bucket روی Disk تقسیم می‌کنم تا کلید مساوی همیشه در همان Bucket قرار بگیرد. سپس هر Bucket قابل‌جاگیری در RAM را جدا با Set یا Map بررسی می‌کنم. اگر Bucket بزرگ‌تر از RAM است، Partition تکمیلی یا External Sort به کار می‌برم؛ اگر علت یک Hot Key با میلیون‌ها تکرار باشد، تقسیم مجدد با همان کلید مفید نیست و می‌توان آن کلید را Stream-count کرد یا Sort خارجی داشت. روش دیگر Sort خارجی و مقایسه رکوردهای مجاور است. Hash Collision را با مقایسه Key واقعی کنترل می‌کنم. Bloom Filter فقط Candidate احتمالی می‌دهد و برای پاسخ دقیق نیازمند تأیید است. Hash Partition و شمارش در شرایط توزیع مناسب زمان CPU مورد انتظار O(n) و حافظه محدود به بزرگ‌ترین Bucket قابل پردازش دارد؛ External Sort هزینه مقایسه O(n log n) و چند گذر I/O ایجاد می‌کند.

**Example** روی فایل یک ترابایتی Bucketهای Disk می‌سازم و با سقف Memory هرکدام را شمارش می‌کنم. Bucket دارای چند میلیون نسخه یک شناسه با شمارش Streaming پردازش و نتیجه ماندگار ثبت می‌شود.

**Follow-up** external sorting، hash partitioning، duplicate detection، Bloom filter، disk I/O.

**کلیدواژه‌ها** external sorting، hash partitioning، duplicate detection، Bloom filter، disk I/O

---
مثال مستند · [Elastic Docs](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results)

برای مطالعهٔ بیشتر · [Binary search](https://cp-algorithms.com/num_methods/binary_search.html) · [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) · [Dijkstra](https://cp-algorithms.com/graph/dijkstra.html) · [Graph algorithms](https://cp-algorithms.com/graph/breadth-first-search.html)
