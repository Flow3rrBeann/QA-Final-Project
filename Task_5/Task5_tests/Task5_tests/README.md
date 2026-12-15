# Task 5 — Playwright ავტოტესტები (Automation Exercise)

ავტორი: ელენე ნარიმანიძე · კურსი: Woman In AI — QA · ინსტრუქტორი: მარიამ გოგინავა · ვადა: 19.12.2026
ტესტ-გეგმა: AE-TP-01, სექცია 5.8 · ქეისები: Task2 (Qase, პროექტი AE)

## რა არის აქ

| ფაილი | Qase ქეისი | რას ამოწმებს |
|---|---|---|
| tests/AE-01_signup.spec.ts | AE-1 | რეგისტრაცია → „ACCOUNT CREATED!“ → „Logged in as“ → ანგარიშის წაშლა |
| tests/AE-04_login_wrong_password.spec.ts | AE-4 | არასწორი პაროლი → „Your email or password is incorrect!“ |
| tests/AE-06_search.spec.ts | AE-6 | ძებნა „top“ → „SEARCHED PRODUCTS“, Blue Top ჩანს, შეუსაბამო პროდუქტები არა |
| tests/AE-14_cart_total.spec.ts | AE-14 | Blue Top × 4 + Men Tshirt × 1 → ფასი, რაოდენობა, Total (2000 და 400) |
| tests/AE-17_checkout.spec.ts | AE-17 | სრული შეკვეთა → „Congratulations! Your order has been confirmed!“ |
| tests/AE-23_subscription.spec.ts | AE-23 | Subscription → „You have been successfully subscribed!“ |
| tests/support.ts | — | საერთო ნაწილი: რეკლამის დაბლოკვა (5.8.5), სატესტო მონაცემები, შესვლა, ანგარიშის შექმნა/წაშლა |
| playwright.config.ts | — | პარამეტრები: baseURL, Chromium, data-qa, screenshot/trace ჩავარდნისას |

---

## ინსტალაცია Windows 11 Pro-ზე (ერთხელ)

### ნაბიჯი 1 — Node.js
1. გახსენი https://nodejs.org და ჩამოტვირთე **LTS** ვერსია (Windows Installer, .msi).
2. გაუშვი ფაილი და ყველგან დააჭირე **Next** → **Install** (ნაგულისხმევი პარამეტრები კარგია).
3. შემოწმება: გახსენი **Command Prompt** (Start → ჩაწერე `cmd` → Enter) და ჩაწერე:
   ```
   node -v
   npm -v
   ```
   თუ ორივე ვერსიის ნომერს აჩვენებს — მზადაა.

### ნაბიჯი 2 — VS Code და Playwright-ის გაფართოება
1. თუ VS Code არ გაქვს: https://code.visualstudio.com → Download for Windows → ინსტალაცია.
2. VS Code-ში მარცხნივ **Extensions** (ოთხი კვადრატის ხატულა, ან Ctrl+Shift+X) → მოძებნე **Playwright Test for VS Code** (Microsoft) → **Install**.

### ნაბიჯი 3 — პროექტის საქაღალდე
1. ეს საქაღალდე (`Task5_tests`) დააკოპირე მაგ. `Documents`-ში: `C:\Users\<შენი სახელი>\Documents\Task5_tests`.
2. VS Code-ში: **File → Open Folder…** → აირჩიე `Task5_tests` → თუ იკითხავს „Do you trust the authors?“ → **Yes, I trust**.

### ნაბიჯი 4 — პაკეტების და ბრაუზერის დაყენება
VS Code-ში: **Terminal → New Terminal** და ჩაწერე სათითაოდ:
```
npm install
npx playwright install chromium
npx playwright --version
```
ბოლო ბრძანება ვერსიას აჩვენებს (ტესტ-გეგმის Entry კრიტერიუმი E5).

> **შეცდომა „running scripts is disabled on this system“?** ტერმინალის პანელში, „+“-ის გვერდით ▾ ისარი → **Command Prompt** და ბრძანება გაიმეორე.

---

## გაშვება

| რა გინდა | ბრძანება |
|---|---|
| ყველა ტესტი (ბრაუზერი არ ჩანს) | `npx playwright test` |
| ყველა ტესტი, ბრაუზრით | `npx playwright test --headed` |
| UI mode — ნაბიჯ-ნაბიჯ ყურება | `npx playwright test --ui` |
| ერთი ფაილი | `npx playwright test tests/AE-14_cart_total.spec.ts` |
| HTML ანგარიშის გახსნა | `npx playwright show-report` |

**VS Code-იდან:** მარცხნივ **Testing** (კოლბის ხატულა) → ზემოთ ▶ (Run All). ქვემოთ **PLAYWRIGHT** ბლოკში მონიშნე მხოლოდ **chromium** და (სურვილისამებრ) **Show browser**.
მოსალოდნელი შედეგი: **6 passed**. ერთი სრული გაშვება ~1–3 წუთია (საჯარო საიტია).

**ტესტ-გეგმის მოთხოვნა (5.8.4, X9):** ჩაბარებამდე სრული ნაკრები გაუშვი **ზედიზედ 2-ჯერ**.

---

## რა ეკრანის ანაბეჭდები შეინახო (Win + Shift + S)

| ფაილის სახელი | რა უნდა ჩანდეს |
|---|---|
| **Task5_Run.png** (D9, სავალდებულო) | VS Code: მარცხნივ Testing პანელი მწვანე ✓-ებით (6 ტესტი), მარჯვნივ გახსნილი ერთი .spec.ts ფაილის კოდი |
| Task5_Run2.png | მეორე გაშვების შედეგი (ტერმინალში `6 passed`) |
| Task5_Report.png | `npx playwright show-report` — HTML ანგარიში, 6 passed |
| Task5_Codegen.png | (სურვილისამებრ) codegen-ის ფანჯარა ჩაწერისას — ამტკიცებს, რომ codegen გამოიყენე |

ასევე შეგიძლია დააზიპო `playwright-report` საქაღალდე და ჩააბარო როგორც ანგარიში.

## codegen (როგორ ჩავწერე და დავხვეწე)
ტესტ-გეგმის მიხედვით ტესტები codegen-ით იწერება და შემდეგ იხვეწება. ჩაწერა:
```
npx playwright codegen https://www.automationexercise.com
```
ან VS Code → Testing → **Record new**. დახვეწისას: სახელში Qase ID, `page.goto('/')` (baseURL), სტაბილური ლოკატორები (getByRole, getByPlaceholder, data-qa → getByTestId), თითოეულ ნაბიჯზე expect, `waitForTimeout` არ არის.

## თუ ტესტი ჩავარდა
1. `npx playwright show-report` → ჩავარდნილ ტესტზე დააჭირე → ნახე შეცდომა, screenshot და trace.
2. მიზეზი სამიდან ერთ-ერთია (5.8.4):
   - **დეფექტი** → მიაბი Task3-ის ID-ს (AE-BUG-…);
   - **ტესტის შეცდომა** → ლოკატორი განაახლე (VS Code → **Pick locator**);
   - **გარემო / რეკლამა** → გაუშვი ხელახლა (5.8.5).
