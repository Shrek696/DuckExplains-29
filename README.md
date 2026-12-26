![The yellow DuckExplains duck in a graduation cap and gold medal beside a stack of books, with the words Ultimate IT Final Exam](assets/banner.svg)

# DuckExplains — Part 29

## Ultimate IT Final Exam

**[Take the final exam](https://shrek696.github.io/DuckExplains-29/)**

[Part 30 — Final Explainer Lesson: Cybersecurity](https://shrek696.github.io/DuckExplains-30/)

28 lessons. 100 questions. One final challenge.

An interactive final exam covering programming, databases, networking,
cybersecurity, artificial intelligence and modern computing. It runs in your
browser, explains every answer and works offline.

## What is DuckExplains?

DuckExplains is a series of small, free websites that explain technology in
plain language. A yellow duck in sunglasses has been there since Part 1.
Part 29 is the final exam for the first 28 parts.

## Why I built this

I built DuckExplains to make technology easier to understand. After exploring
dozens of concepts throughout the series, I wanted to create a final challenge
that encourages people to apply their knowledge, identify weaknesses and
continue learning.

AI-assisted development was used for the code, the illustrations and the
questions. The project includes manual review and automated checks, but mistakes can
remain. Please open an issue if you find one.

## Who is it for?

- Students in computer science, IT and business intelligence
- Self-taught developers
- People preparing for technical interviews
- Anyone who has followed the DuckExplains series

## Features

- 150 original questions and ten reading passages
- 100 questions in random order for every exam
- An optional 120-minute timer
- Flags, a question overview and progress that is saved automatically
- An explanation for every alternative, right or wrong
- Results for each subject, with lessons to repeat
- A personal PDF certificate from 50 points
- Exam history and a separate practice mode
- Keyboard support, reduced motion and a mobile layout

## Screenshots

| The start page | A question in the exam |
|---|---|
| ![Start page with the graduation duck, the title Ultimate IT Final Exam and the Start Final Exam button](assets/shots/intro.png) | ![A question in the exam with four alternatives, a progress bar and the number of answered questions](assets/shots/exam.png) |

| The question overview | A reading question |
|---|---|
| ![Overview with 100 numbered buttons that show answered, flagged and current questions](assets/shots/navigator.png) | ![A technical passage above a question about its content](assets/shots/reading.png) |

| The results | The answer review |
|---|---|
| ![Results page with a circular score, a grade and the performance for each subject](assets/shots/results.png) | ![A reviewed question with the correct answer, the chosen answer and explanations](assets/shots/review.png) |

| The certificate | On a phone |
|---|---|
| ![Certificate of Completion with a fictional name, a score, a grade and a date](assets/shots/certificate.png) | ![An exam question on a narrow phone screen](assets/shots/mobile.png) |

The screenshots show a test run with a fictional name. The app calculated the score.

## The question bank

The bank contains 150 questions: 30 intermediate, 75 advanced and 45 expert.

| Format | Questions |
|---|---:|
| Conceptual understanding | 30 |
| Realistic scenarios | 40 |
| Programming and code analysis | 25 |
| Troubleshooting | 20 |
| Data and diagrams | 15 |
| Advanced reading | 20 |

The reading questions belong to ten technical passages. The passage is always
shown together with its question. All companies, people and numbers in the
questions are made up.

## The exam

Every exam has 100 different questions: 20 intermediate, 50 advanced and
30 expert. The number from each subject is always the same.

| Subject | In the bank | In each exam |
|---|---:|---:|
| Git, GitHub and Development Workflows | 12 | 8 |
| Web Development and Internet Fundamentals | 15 | 10 |
| Programming and Computational Thinking | 21 | 14 |
| Databases and SQL | 15 | 10 |
| Computer Architecture and Operating Systems | 15 | 10 |
| Networking and Distributed Systems | 15 | 10 |
| Cybersecurity and Information Security | 24 | 16 |
| Artificial Intelligence and Machine Learning | 12 | 8 |
| Data Science and Business Intelligence | 12 | 8 |
| Advanced IT Analysis and System Design | 9 | 6 |
| **Total** | **150** | **100** |

Questions and alternatives are shuffled. Two exams will share some questions,
because 100 of 150 are used each time.

## Exam mode and practice mode

| | Exam | Practice |
|---|---|---|
| Questions | 100 | 10, 25 or 50, where available |
| Subjects | All ten | All or one |
| Explanations | After submission | After each answer |
| Time | Unlimited or 120 minutes | Unlimited |
| Certificate | From 50 points | No |

## Grades

A correct answer gives one point. Wrong and unanswered questions give zero.

| Score | Grade | Meaning |
|---|---|---|
| 95–100 | S | Outstanding |
| 90–94 | A | Excellent |
| 80–89 | B | Very Good |
| 70–79 | C | Good |
| 60–69 | D | Satisfactory |
| 50–59 | E | Pass |
| 0–49 | F | Failed |

## Example questions

**Programming.** What does this Python 3 program print?

```python
def add_item(item, basket=[]):
    basket.append(item)
    return len(basket)

print(add_item("pen"), add_item("cup", []), add_item("bag"))
```

<details>
<summary>Show the answer</summary>

`1 1 2`. The default list is created once, when the function is defined. The
first and third calls share it. The second call brings its own list.

</details>

**Security.** A firewall uses the first rule that matches. Rule 1 denies the
entire office network, and rule 2 allows one computer in it. Why is that
computer still blocked?

<details>
<summary>Show the answer</summary>

Its address already matches rule 1, so rule 2 is never read. The specific
exception must come before the general rule.

</details>

## The certificate

A finished exam with at least 50 points gives a personal certificate as a PDF
in A4 landscape format. The PDF is created in your browser. The name is optional.

The certificate is an independent educational achievement. It is not an
accredited academic qualification.

## Built with

HTML5, CSS3, JavaScript and SVG. No frameworks and nothing to install.

| File | What it does |
|---|---|
| `index.html` | The single page that holds everything |
| `bank.js` | The questions and reading passages |
| `engine.js` | Selection, shuffling and scoring |
| `app.js` | The views, saved progress and history |
| `certificate.js` | The certificate and the PDF |
| `style.css` | Colors, type and layout |

## Run locally

1. Choose **Code**, then **Download ZIP**, and unpack it.
   Or run `git clone https://github.com/Shrek696/DuckExplains-29.git`.
2. Open `index.html` in a modern browser.

There is no build step. The exam needs no internet connection after the
download. Links to earlier parts and references do need one.

## Privacy

- No account, advertisements or tracking.
- Your answers, history and certificate name stay in your browser.
- The app uses localStorage and keeps the 20 latest attempts.
- If storage is turned off, the exam still works, but progress is lost when
  you close the page.

## Limitations

- The answers are part of the downloaded files, and the timer runs on your own
  device. The exam is made for learning and is not suitable for supervised tests.
- Clearing the browser's data also removes your progress and history.
- Progress does not move between browsers or devices. Storage for a local
  file can vary by browser, browsing mode and the path of the file. Keep the
  downloaded folder in place and use the same browser to resume.
- For offline use, open the downloaded files. Reloading the hosted site requires
  a network connection. If a timed exam closes, its deadline stays fixed and
  the app submits saved answers the next time it opens after that deadline.
- PDF pages preserve the rendered text as a high-resolution image. Available
  characters depend on the fonts installed on your device.

## Educational references

See [SOURCES.md](SOURCES.md) for the documentation behind the topics.

## Previous DuckExplains lessons

- [Part 1](https://shrek696.github.io/DuckExplains/): repo, fork, star, README
  and commit
- [Part 2](https://shrek696.github.io/DuckExplains-2/): Git, download, issue,
  branch and pull request
- [Part 3](https://shrek696.github.io/DuckExplains-3/): open source, license,
  clone, green squares and secrets
- [Part 4](https://shrek696.github.io/DuckExplains-4/): Pages, Projects, push
  and pull, conflicts and Actions
- [Part 5](https://shrek696.github.io/DuckExplains-5/): first repo, Markdown,
  profile, follow and safety
- [Part 6](https://shrek696.github.io/DuckExplains-6/): terminal, localhost,
  API, error and deploy
- [Part 7](https://shrek696.github.io/DuckExplains-7/): HTML, CSS, JavaScript,
  frontend, backend and databases
- [Part 8](https://shrek696.github.io/DuckExplains-8/): AI words
- [Part 9](https://shrek696.github.io/DuckExplains-9/): phishing, 2FA,
  passwords, cookies and VPN
- [Part 10](https://shrek696.github.io/DuckExplains-10/): data, KPI,
  dashboards, SQL and misleading charts
- [Part 11](https://shrek696.github.io/DuckExplains-11/): variables,
  functions, loops, if statements and arrays
- [Part 12](https://shrek696.github.io/DuckExplains-12/): strings,
  integers, booleans, objects and bugs
- [Part 13](https://shrek696.github.io/DuckExplains-13/): operators,
  comparisons, logic, parameters and return
- [Part 14](https://shrek696.github.io/DuckExplains-14/): RAM, storage,
  cache, local storage and sessions
- [Part 15](https://shrek696.github.io/DuckExplains-15/): programming languages,
  source code, compilers, interpreters and machine code
- [Part 16](https://shrek696.github.io/DuckExplains-16/): dependencies,
  package managers, builds, testing and releases
- [Part 17](https://shrek696.github.io/DuckExplains-17/): clients, servers,
  HTTP, requests, responses and status codes
- [Part 18](https://shrek696.github.io/DuckExplains-18/): databases, tables,
  rows, columns, primary keys and foreign keys
- [Part 19](https://shrek696.github.io/DuckExplains-19/): internet,
  IP addresses, DNS, routers and data packets
- [Part 20](https://shrek696.github.io/DuckExplains-20/): operating systems,
  kernels, processes, file systems and drivers
- [Part 21](https://shrek696.github.io/DuckExplains-21/): cybersecurity,
  assets, threats, vulnerabilities and risk
- [Part 22](https://shrek696.github.io/DuckExplains-22/): malware,
  viruses, Trojans, ransomware and spyware
- [Part 23](https://shrek696.github.io/DuckExplains-23/): strong passwords,
  password reuse, passphrases, password managers and MFA
- [Part 24](https://shrek696.github.io/DuckExplains-24/): encryption,
  decryption, keys, symmetric and asymmetric encryption
- [Part 25](https://shrek696.github.io/DuckExplains-25/): firewalls,
  network traffic, ports, firewall rules and traffic directions
- [Part 26](https://shrek696.github.io/DuckExplains-26/): antivirus,
  scanning, real-time protection, quarantine and security updates
- [Part 27](https://shrek696.github.io/DuckExplains-27/): social engineering,
  phishing, impersonation, urgency and verification
- [Part 28](https://shrek696.github.io/DuckExplains-28/): advanced IT reading,
  ten passages and fifty questions

## Author

Made by [Shrek696](https://github.com/Shrek696).

## License

[MIT License](LICENSE). The fonts have their own licenses in `assets/fonts`.
