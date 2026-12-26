/*
  DuckExplains 29: THE QUESTION BANK

  150 original questions and ten reading passages.
  Answers are found through correctOptionId, never through their position.
  Fields that a question does not use are null.
  All companies, people, numbers and logs are made up for teaching.
*/
window.passages = {
  "p1": {
    "title": "Short branches, unfinished features",
    "text": "A hospital scheduling team once worked on long-lived feature branches. Developers stayed on separate branches for four to six weeks and merged shortly before each release. Every merge produced conflicts, but the conflicts Git reported were not the most expensive problem. Several defects came from changes that merged cleanly: one branch had renamed the meaning of a status value, while another branch still relied on the old meaning. Git compares lines of text, so it had no reason to object.\n\nThe team changed its approach. Branches now live for one or two days, and every merge into main must pass an automated test suite and one human review. Because a large feature rarely fits into two days, incomplete work is merged behind a feature flag. The code exists in production, but users cannot reach it until the flag is enabled.\n\nThe new workflow has its own costs. Each flag creates two possible paths through the program, and both must keep working. After eight months the team counted 43 flags, of which 29 belonged to features that had been fully released long ago. A review also found that some developers split work into fragments so small that reviewers no longer understood the purpose of a change.\n\nThe team kept the short branches but added two rules. Every flag receives an owner and a removal date, and every pull request must explain how it fits into the larger feature. Merge conflicts did not disappear. They became smaller, appeared earlier and were usually resolved by people who still remembered why the code had been written."
  },
  "p2": {
    "title": "Where should the page be built?",
    "text": "A university publishes a catalogue with 9,000 courses. In the first version, the server sent an almost empty HTML document together with a large JavaScript file. The browser downloaded the script, requested course data from an API and then created the visible page. On office computers this felt smooth, especially when users moved between courses, because only new data had to be fetched. On older phones with weak connections, visitors looked at a blank screen for up to nine seconds.\n\nThe team rebuilt the first view so that the server sends complete HTML containing the course information. Text now appears in about two seconds on the same phones. However, a new complaint followed. Visitors could see the \"Add to plan\" button before it worked, because the browser still had to download and run the JavaScript that attaches the button's behavior. During this interval, taps appeared to be ignored.\n\nThe team considered removing JavaScript altogether. Course descriptions change once per semester and need no scripting, but the planning tool compares schedules immediately while a student experiments. A full page load for every change would make that tool frustrating.\n\nThe final design treats the parts differently. Descriptions are generated as static HTML files when the content changes and are served from a cache. The plan button is an ordinary HTML form, so it works through a normal request before the script arrives. When the script is ready, it improves the form by updating the plan without reloading. Only the planning tool downloads the full client-side code. The total amount of code did not shrink dramatically, but most visitors no longer download the parts they never use."
  },
  "p3": {
    "title": "The fast function that was wrong",
    "text": "A shipping company had a function that calculated the price of a delivery. It read the weight, the destination and the customer's agreement, and one call took about 80 milliseconds because the agreement was loaded from another system. During busy hours the same combinations were requested thousands of times. A developer added memoization: the function stored each result in a dictionary, and later calls with the same key returned the stored value in less than a millisecond.\n\nAll existing tests passed. Two weeks later, a customer complained that a new discount had not been applied. The key consisted of weight and destination, but the customer number had been forgotten. Whoever asked first decided the price for everyone with the same weight and destination. The tests had not revealed the fault because each test created a new program instance and called the function only once.\n\nAfter the key had been corrected, a second problem appeared. Agreements could change during the day, while the stored results lived until the program was restarted. The team discussed three alternatives. Removing the stored result when an agreement changed would be precise, but every place that edits agreements would have to remember it. A lifetime of five minutes would be simple, but prices could be wrong for up to five minutes. Including the version number of the agreement in the key would avoid outdated results, but the version had to be read before each lookup, which took about four milliseconds.\n\nThe team selected the version number. It also added a test that calls the function twice with different customers, and a test that changes an agreement between two calls. The company regarded a slightly slower correct price as better than an instant wrong one."
  },
  "p4": {
    "title": "A report that never happened",
    "text": "Every evening, a bank's reporting program calculated the total of all accounts. It read the account table from beginning to end, which took about six minutes. Transfers continued during this time. One evening, the total was 20,000 kronor too high, although every single account was correct when it was checked afterwards.\n\nThe explanation was a transfer of 20,000 kronor from account 100 to account 900. The program read account 100 before the transfer was committed and account 900 after it, so the same money was counted twice. A transfer in the opposite direction could instead have been missed completely. Each transfer was atomic, and the program never read uncommitted data. The total nevertheless described a state that had never existed.\n\nOne proposal was to lock the entire table during the report. The total would be correct, but customers would have to wait up to six minutes for transfers. Another proposal was to run the report on a replica. This would reduce the load on the main database, but the same problem could occur there if changes continued to arrive while the table was being read.\n\nThe bank instead ran the report in a transaction that reads from one consistent snapshot. The program sees the data as it was at one point in time, while transfers continue. The database must keep older versions of changed rows until the report has finished, which requires extra space. The result is also slightly outdated when it is delivered. The bank decided that a correct total for 22:00 was more useful than an approximate total for an unknown moment."
  },
  "p5": {
    "title": "When saved is not yet saved",
    "text": "A laboratory records measurements from a machine that runs for days. The first version of the program wrote each measurement to a file and showed the message \"Saved\". One night the power failed. When the computer started again, the last 25 seconds of measurements were missing, even though the program had reported every one of them as saved.\n\nThe program had not lied deliberately. When a program writes to a file, the operating system commonly places the data in memory first and reports success. The data is transferred to the storage device later, often together with other data. This makes writing much faster, because memory is far quicker than storage and because many small writes can be combined. A normal program crash does not harm data that the operating system has already received. A power failure removes everything that exists only in memory.\n\nThe developers changed the program so that it asked the operating system to flush each measurement to the storage device before continuing. The losses disappeared in their tests, but the program could now handle only about 90 measurements per second. The machine produced 400.\n\nA compromise was needed. The program now collects measurements for half a second, writes them together and performs one flush for the whole group. The message \"Saved\" appears only after the flush has succeeded. About half a second of data plus any measurements arriving during a flush can be lost, and the user can see which measurements are confirmed. The developers also considered a battery backup. It would give the computer time to shut down properly, but it would not help if the operating system itself stopped responding. They installed one as an addition and kept the grouped flush."
  },
  "p6": {
    "title": "The connection that became slow when it was used",
    "text": "A small design studio complained about poor video meetings. The provider's test showed 100 Mbit/s for downloads and 20 Mbit/s for uploads, which is far more than a meeting needs. The time for a small packet to reach a nearby server and return was only 14 milliseconds. According to these numbers, the connection was excellent.\n\nThe problems appeared only when somebody uploaded large project files. A technician repeated the measurement during an upload. The same small packet now needed 900 milliseconds, although almost no packets were lost. The upload used the entire capacity, and the studio's router placed packets that could not be sent immediately in a queue. The queue was very long. Packets from the video meeting had to wait behind thousands of packets from the file transfer.\n\nThe studio's first idea was to buy a faster connection. This would shorten the uploads, but a file transfer normally tries to use all available capacity, so the queue could be filled again. The second idea was to make the queue extremely short. The delay would fall, but short bursts would cause unnecessary packet loss, and the capacity would be used less effectively.\n\nThe technician instead activated a feature in the router that keeps queues short and shares the capacity between active flows. When the queue delay stays above a target, the router drops or marks some packets, and the sender's TCP connection reduces its speed. The upload became about 6% slower. The delay for the meeting stayed below 40 milliseconds during uploads. The technician noted that the original test had measured the empty connection, while the users experienced the busy one."
  },
  "p7": {
    "title": "The backup that could be read",
    "text": "A clinic with 60 employees encrypted the backups of its patient system. The auditor's first question was therefore answered quickly: yes, the copies were encrypted with a strong, modern algorithm. The second question was more difficult. Where was the key? It was stored in a configuration file on the backup server, next to the copies it protected. Anyone who obtained the entire server would receive both the locked box and the key.\n\nThe clinic moved the key to a key management service. The backup server may now ask the service to encrypt a data key for each new backup, but it has no permission to decrypt. Decryption is allowed only for a separate recovery account, which two people must activate together. Every use of the key is recorded in a log that the backup server cannot change.\n\nThe new design had a consequence that was discovered during an exercise. A test restoration failed because one of the two authorized people had left the clinic, and nobody had been appointed as a replacement. The data was well protected, also against its owner. If the exercise had been a real emergency, the clinic would have been without its patient records for at least a day.\n\nThe clinic now has four authorized people, of whom any two are sufficient. A sealed recovery procedure is stored outside the building, and a restoration is practiced every quarter. The auditor's final report made a general observation. Encryption does not remove the need for protection. It moves the problem from a large amount of data to a small key, which is easier to guard but catastrophic to lose."
  },
  "p8": {
    "title": "The assistant that passed its test",
    "text": "A telecom company built an assistant that suggested replies to customer support messages. A language model wrote each suggestion, and an employee decided whether to send it. Before the launch, the assistant was tested on 1,000 old messages. Experts judged 92% of the suggestions to be usable, and the project was approved.\n\nAfter four months, employees accepted only 71% of the suggestions without changes. The model had not been altered. An investigation found three differences between the test and reality. First, the company had introduced new subscriptions, and the assistant still described the old ones. Second, the test had contained mostly short questions about invoices, since these were easy to collect, while real customers often described several problems in one message. Third, some employees had begun to correct details of style that did not affect the customer, so the acceptance rate was partly a measure of taste.\n\nThe team wanted to retrain the model immediately. An analyst suggested examining the errors by category first. The result showed that 60% of the serious errors concerned the new subscriptions. The information was already available in an internal document that the assistant had never been given. Connecting the assistant to this document reduced the serious errors considerably without any training.\n\nThe company then changed how it evaluated the assistant. A new sample of 200 real messages is collected every month, with a fixed proportion of difficult cases. Serious factual errors are counted separately from changes in style. The old test is still used, but only to discover whether an update has made something worse. The team no longer describes the assistant with one percentage."
  },
  "p9": {
    "title": "Faster deliveries on paper",
    "text": "A furniture company wanted to improve its deliveries. Management selected one key figure: the average number of days between order and delivery, calculated for all orders delivered during the month. The target was seven days, and warehouse managers received a bonus when it was reached.\n\nAfter half a year, the figure had fallen from 9.4 to 6.8 days. At the same time, complaints about deliveries had increased by 30%. An analyst examined the underlying data and found two effects. When the warehouses had limited capacity, employees gave priority to new orders that could still be delivered within seven days. An order that was already late could only make the average worse, so it was moved to the back of the queue. In addition, the figure included only orders that had been delivered. An order that had waited 40 days and was still waiting did not appear in the calculation at all.\n\nThe analyst did not claim that the employees had falsified anything. They had acted according to what was measured. Some managers now wanted to abandon numerical targets. The analyst argued that the problem was not measurement itself but a single measure that could be improved while the customers' situation became worse.\n\nThe company replaced the figure with three. The first is the proportion of all orders that arrive on the date promised to the customer, where an undelivered order counts as late once its date has passed. The second is the age of the oldest 5% of open orders. The third is the number of complaints per 100 orders. The bonus was removed from the individual figure. When two measures move in different directions, the group must now investigate the reason before it celebrates."
  },
  "p10": {
    "title": "Between the order and the warehouse",
    "text": "A company sold concert equipment through a website. When a customer placed an order, the order service called the payment service, the warehouse service and the email service in sequence. The customer received an answer when all three had responded. This was easy to follow, but the email service was unreliable. When it failed, the entire order failed, even though the payment had been completed and the goods were in stock.\n\nThe team introduced a message queue. The order service still waited for the payment, but then stored the order and published an event. The warehouse and email services read the event when they were able to. An interruption in the email service now meant that confirmations were delayed, not that orders were lost.\n\nNew questions appeared. The queue promised to deliver each message at least once, which means that a message can arrive again if the confirmation from the receiver is lost. During one night, 35 customers received two packages. The warehouse service was changed so that it stored the ID of each processed event together with the reservation in one database transaction. A repeated event could then be recognized and skipped.\n\nThe customers' view also had to change. A confirmed order was no longer guaranteed to be visible in the warehouse system immediately. The website began to show the status \"Received, being prepared\" and updated it later. For the last item in stock, two orders could still be received before the warehouse had handled either of them. The company considered letting the warehouse answer directly again, but it chose to apologize and refund the few customers affected. For expensive custom-made products, the company made the opposite choice and reserves the item before the order is confirmed."
  }
};

window.bank = [
  {
    "id": "git-001",
    "category": 1,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      1,
      2
    ],
    "passageId": null,
    "scenario": null,
    "question": "A developer has edited three files but wants the next commit to contain only the bug fix in one of them. Which part of Git makes this possible?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-001-1",
        "text": "The remote repository, which filters unrelated files during a push.",
        "explanation": "A push transfers finished commits. It does not remove files from them."
      },
      {
        "id": "git-001-2",
        "text": "The commit history, which separates edits by file after committing.",
        "explanation": "History shows what was committed. It cannot choose content for a commit that has not been created."
      },
      {
        "id": "git-001-3",
        "text": "The staging area, which holds the next proposed snapshot.",
        "explanation": "The index records exactly what the next commit will contain, so one file can be staged while the others wait."
      },
      {
        "id": "git-001-4",
        "text": "The merge process, which groups related edits into one commit.",
        "explanation": "Merging combines lines of development. It does not sort uncommitted edits by purpose."
      }
    ],
    "correctOptionId": "git-001-3",
    "explanation": "Git separates three places: the working directory with your edits, the staging area with the content chosen for the next commit, and the repository with the finished commits. Running git add on one file stages only that file. The other two edits stay in the working directory and can become a separate commit later.",
    "takeaway": "The staging area lets you build a focused commit from a messy working directory."
  },
  {
    "id": "git-002",
    "category": 1,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": null,
    "question": "A repository has 4,000 commits, yet creating a new branch takes almost no time or space. What explains this?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-002-1",
        "text": "A branch is a small movable reference that points to one commit.",
        "explanation": "Creating a branch writes one reference. All existing commits are shared."
      },
      {
        "id": "git-002-2",
        "text": "Git compresses a complete copy of the project for each new branch.",
        "explanation": "No project copy is made when a branch is created, compressed or otherwise."
      },
      {
        "id": "git-002-3",
        "text": "The new branch stays empty until its first push to a remote server.",
        "explanation": "The branch immediately points to an existing commit with full history. A remote is not required."
      },
      {
        "id": "git-002-4",
        "text": "Git copies the 4,000 commits in the background after the command ends.",
        "explanation": "Commits are never duplicated for a branch. Both branches refer to the same objects."
      }
    ],
    "correctOptionId": "git-002-1",
    "explanation": "Commits form a graph, and each commit refers to its parent or parents. A branch name is only a reference to one commit in that graph. When you commit while on a branch, Git moves that reference to the new commit. This is why branches are cheap and why two branches can share most of their history.",
    "takeaway": "A branch is a movable pointer into shared history, not a copy of the project."
  },
  {
    "id": "git-003",
    "category": 1,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": null,
    "question": "A developer runs git fetch origin and it downloads five new commits from the shared main branch. What has happened to the developer's local main branch?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-003-1",
        "text": "It now contains the five commits, ready to be reviewed or pushed.",
        "explanation": "That would require a further step such as git merge, git rebase or git pull."
      },
      {
        "id": "git-003-2",
        "text": "It has been replaced, and unpushed local commits were moved to the stash.",
        "explanation": "Fetch neither replaces local branches nor stashes anything."
      },
      {
        "id": "git-003-3",
        "text": "It contains the five commits as staged changes in the working directory.",
        "explanation": "Fetch does not touch the staging area or the working directory."
      },
      {
        "id": "git-003-4",
        "text": "Local main stays put while origin/main advances.",
        "explanation": "Fetch updates what your repository knows about the remote and leaves local branches alone."
      }
    ],
    "correctOptionId": "git-003-4",
    "explanation": "Fetch downloads objects and updates remote-tracking references such as origin/main. Your own branch, staging area and files stay as they were, so you can inspect the incoming commits first. A default git pull runs a fetch and then integrates the fetched commits into the current branch.",
    "takeaway": "Fetch updates your knowledge of the remote. Pull also changes your current branch."
  },
  {
    "id": "git-004",
    "category": 1,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": "A team at an online store protects its main branch. Changes must arrive through a pull request, pass the automated tests and be approved by a colleague. A developer has a fix that passes all tests on their own computer.",
    "question": "What does the pull request add that the developer's local test run cannot provide?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-004-1",
        "text": "It guarantees that the merged change is free from defects in production.",
        "explanation": "Review and tests lower the risk of defects. Neither one can prove their absence."
      },
      {
        "id": "git-004-2",
        "text": "A second person can judge the design and intent before the change is shared.",
        "explanation": "Review examines readability, assumptions and purpose, which passing tests do not measure."
      },
      {
        "id": "git-004-3",
        "text": "It converts the local commits into a format that the main branch accepts.",
        "explanation": "Commits have the same format on every branch. No conversion takes place."
      },
      {
        "id": "git-004-4",
        "text": "It removes the need to run automated tests on the shared repository.",
        "explanation": "The automated run is still useful because it uses a clean and consistent environment."
      }
    ],
    "correctOptionId": "git-004-2",
    "explanation": "A pull request is a proposal and a discussion around a set of commits. Reviewers can question assumptions, notice missing cases and spread knowledge of the code. Automated tests check the behavior somebody thought of testing, so review and testing cover different kinds of mistakes.",
    "takeaway": "Tests check expected behavior. Review checks whether the change makes sense."
  },
  {
    "id": "git-005",
    "category": 1,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      3
    ],
    "passageId": null,
    "scenario": "A developer accidentally commits a payment service key and pushes it to a public repository. Ten minutes later they push a new commit that deletes the file. The key no longer appears in the latest version of the project.",
    "question": "What should the developer do first?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-005-1",
        "text": "Add the file name to .gitignore so that the key cannot be exposed.",
        "explanation": "An ignore rule prevents future accidental additions. It has no effect on what was already published."
      },
      {
        "id": "git-005-2",
        "text": "Revoke the key at the payment service and issue a replacement.",
        "explanation": "Revoking makes every existing copy worthless, wherever it has already been stored."
      },
      {
        "id": "git-005-3",
        "text": "Make the repository private so that earlier downloads become invalid.",
        "explanation": "Changing visibility cannot recall clones, forks, caches or automated scans."
      },
      {
        "id": "git-005-4",
        "text": "Rename the file in the history so that automated searches overlook it.",
        "explanation": "Hiding the name leaves the secret readable in older commits and in existing copies."
      }
    ],
    "correctOptionId": "git-005-2",
    "explanation": "Deleting a file in a new commit leaves the earlier commit intact, so the key remains in the history. Public repositories may be copied or scanned within minutes. The secret must be treated as compromised and revoked. Cleaning the history can follow, but it is not a substitute for rotation.",
    "takeaway": "A published secret is a compromised secret. Rotate it first and clean up afterwards."
  },
  {
    "id": "git-006",
    "category": 1,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": "Yesterday a commit was pushed to the shared main branch. It introduced a pricing bug. Since then, seven colleagues have pulled main and three have added new commits on top of it. The team wants the bug gone from production quickly without disturbing its colleagues.",
    "question": "Which action best fits the situation?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-006-1",
        "text": "Reset main to the commit before the bug and force-push the result.",
        "explanation": "This rewrites shared history and would drop the three newer commits from main."
      },
      {
        "id": "git-006-2",
        "text": "Amend the faulty commit locally and push it over the shared version.",
        "explanation": "Amending creates a different commit. The published history would have to be overwritten."
      },
      {
        "id": "git-006-3",
        "text": "Delete main and recreate it from one colleague's older local copy.",
        "explanation": "This discards valid work and forces every colleague to repair their repository."
      },
      {
        "id": "git-006-4",
        "text": "Revert the faulty change in a new commit.",
        "explanation": "The branch moves forward normally, so everyone can receive the correction with an ordinary pull."
      }
    ],
    "correctOptionId": "git-006-4",
    "explanation": "Reset and amend change existing history. On a private branch that is often fine, but here seven people already build on the published commits. A revert adds a new commit whose content undoes the old one. The mistake stays visible in the history, and the newer commits remain in place. If later commits changed the same lines, the revert may need conflict resolution.",
    "takeaway": "Undo shared history by adding a commit, not by rewriting what others already have."
  },
  {
    "id": "git-007",
    "category": 1,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      1,
      2
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which content does notes.txt have in the new commit?",
    "code": "echo \"draft\" > notes.txt\ngit add notes.txt\necho \"final\" > notes.txt\ngit commit -m \"Save notes\"",
    "language": "bash",
    "data": null,
    "options": [
      {
        "id": "git-007-1",
        "text": "draft",
        "explanation": "git add stored this content in the staging area, and the commit used the staged version."
      },
      {
        "id": "git-007-2",
        "text": "final",
        "explanation": "This content exists only in the working directory because it was written after git add."
      },
      {
        "id": "git-007-3",
        "text": "draft followed by final",
        "explanation": "A single > operator overwrites the file, and Git does not join staged and unstaged versions."
      },
      {
        "id": "git-007-4",
        "text": "The file is missing from the commit",
        "explanation": "The file was staged before the commit, so it is included."
      }
    ],
    "correctOptionId": "git-007-1",
    "explanation": "Step 1 writes draft. Step 2 stages the content as it is at that moment. Step 3 replaces the working file with final but leaves the staged content alone. Step 4 commits what is staged, which is draft. After the commit, git status reports notes.txt as modified because the working directory contains final.",
    "takeaway": "git add stages the content at that moment, not a promise to include later edits."
  },
  {
    "id": "git-008",
    "category": 1,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      4
    ],
    "passageId": null,
    "scenario": "A website works on a developer's Windows laptop. After it is published with GitHub Pages, one image is missing and the browser reports status 404 for that file. The HTML refers to images/logo.png, while the repository contains images/Logo.PNG.",
    "question": "What is the most likely cause?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-008-1",
        "text": "GitHub Pages can serve HTML files but not image files from a repository.",
        "explanation": "Pages serves static files of many kinds, including images."
      },
      {
        "id": "git-008-2",
        "text": "The image must be stored in the same folder as the HTML page.",
        "explanation": "Relative paths may point into subfolders. The folder is not the problem here."
      },
      {
        "id": "git-008-3",
        "text": "File paths on the deployed site are case-sensitive.",
        "explanation": "Logo.PNG and logo.png are different paths there, while the default Windows file system treats them as equal."
      },
      {
        "id": "git-008-4",
        "text": "The browser needs a database connection before it can load the image.",
        "explanation": "Static images are requested over HTTP and need no database."
      }
    ],
    "correctOptionId": "git-008-3",
    "explanation": "The request reached the server, and the server answered that the path does not exist. The laptop hid the mistake because Windows normally ignores letter case when it opens files. Using exactly the same spelling in the HTML and in the repository solves the problem.",
    "takeaway": "Match file names exactly, because a case mismatch can work locally and fail online."
  },
  {
    "id": "git-009",
    "category": 1,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": "A developer runs git push and receives the message \"rejected (non-fast-forward)\". A colleague pushed two commits to the same remote branch an hour earlier. The developer's own work is committed locally.",
    "question": "Which step resolves the problem while keeping both people's work?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-009-1",
        "text": "Repeat the push with --force so that the remote accepts the branch.",
        "explanation": "Force would move the remote branch away from the colleague's two commits."
      },
      {
        "id": "git-009-2",
        "text": "Delete the local commits and copy the edited files in by hand.",
        "explanation": "This throws away useful history and risks losing or overwriting work."
      },
      {
        "id": "git-009-3",
        "text": "Create an empty commit so that the local branch becomes the longest.",
        "explanation": "Length is irrelevant. The remote commits would still be missing from the local history."
      },
      {
        "id": "git-009-4",
        "text": "Fetch the remote commits, integrate them locally and push again.",
        "explanation": "The local branch then contains the colleague's commits, so the remote can move forward."
      }
    ],
    "correctOptionId": "git-009-4",
    "explanation": "A push is a fast-forward when the remote's current commit is an ancestor of the pushed commit. Here the two histories have diverged. Merging or rebasing onto the fetched commits creates a local history that includes the colleague's work, after which a normal push succeeds.",
    "takeaway": "A rejected push usually means that the remote has work you have not integrated yet."
  },
  {
    "id": "git-010",
    "category": 1,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": null,
    "scenario": null,
    "question": "Both branches start from the shared commit B. A developer rebases feature onto main, and no conflicts occur. Which description of the result is correct?",
    "code": null,
    "language": null,
    "data": "main:     A --- B --- C\nfeature:        B --- D --- E",
    "options": [
      {
        "id": "git-010-1",
        "text": "A merge commit with the parents C and E is added at the end of feature.",
        "explanation": "That describes git merge. Rebase produces a linear sequence without such a commit."
      },
      {
        "id": "git-010-2",
        "text": "Commits D and E keep their IDs because their file changes stay the same.",
        "explanation": "The ID also depends on the parent commit, which is now different."
      },
      {
        "id": "git-010-3",
        "text": "D and E are replayed after C as new commits D′ and E′.",
        "explanation": "Rebase replays the changes as new commits with new parents, so their identifiers change."
      },
      {
        "id": "git-010-4",
        "text": "Commit C is moved to feature, so main ends at B when the rebase finishes.",
        "explanation": "Rebasing feature does not move main. It still points to C."
      }
    ],
    "correctOptionId": "git-010-3",
    "explanation": "A commit ID is calculated from its content, metadata and parent IDs. After the rebase, the first replayed commit has C as its parent instead of B, which changes its ID. The second commit has a new parent as well, so its ID also changes. This is the reason why rebasing a branch that others already use causes confusion.",
    "takeaway": "Rebase creates replacement commits, so use it with care on shared branches."
  },
  {
    "id": "git-011",
    "category": 1,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": "p1",
    "scenario": null,
    "question": "Which defect described in the passage would most likely escape Git's conflict detection?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-011-1",
        "text": "Two branches replace the same line of a scheduling function in different ways.",
        "explanation": "Overlapping edits to one line are exactly what Git reports as a conflict."
      },
      {
        "id": "git-011-2",
        "text": "One branch changes what a status value means while another uses the old meaning.",
        "explanation": "The edits touch different lines, so they merge cleanly even though the logic no longer agrees."
      },
      {
        "id": "git-011-3",
        "text": "One branch deletes a function that another branch has edited in the same place.",
        "explanation": "Git reports this overlap because it cannot decide which version to keep."
      },
      {
        "id": "git-011-4",
        "text": "Two branches rename the same configuration key to two different names.",
        "explanation": "Both edits change the same line, which produces a visible conflict."
      }
    ],
    "correctOptionId": "git-011-2",
    "explanation": "The passage states that the most expensive defects came from changes that merged cleanly. Git compares text and does not understand meaning. A semantic conflict therefore needs tests, review and communication to be discovered.",
    "takeaway": "A clean merge shows that the text fits together, not that the logic does."
  },
  {
    "id": "git-012",
    "category": 1,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      2,
      4
    ],
    "passageId": "p1",
    "scenario": null,
    "question": "A second team wants to copy the workflow. It has no automated tests, and releases happen twice a year. Based on the passage, which risk should it address before moving to one-day branches?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "git-012-1",
        "text": "Merges would reach main with little evidence that changes work together.",
        "explanation": "The hospital team relies on a test suite at every merge. Without one, small merges only spread mistakes sooner."
      },
      {
        "id": "git-012-2",
        "text": "Short branches would increase the size of each individual merge conflict.",
        "explanation": "The passage reports the opposite. Conflicts became smaller and appeared earlier."
      },
      {
        "id": "git-012-3",
        "text": "Feature flags would make it impossible to review incomplete work.",
        "explanation": "Flags hide unfinished features from users. The code itself can still be reviewed."
      },
      {
        "id": "git-012-4",
        "text": "Rare releases would prevent the team from merging into main more than twice.",
        "explanation": "Merging and releasing are separate activities. Code can be merged daily and released later."
      }
    ],
    "correctOptionId": "git-012-1",
    "explanation": "The workflow is a set of parts that support each other: short branches, tests, review and flags with owners. The passage does not claim that branch length alone gave the improvement. A team that copies only the visible part takes on frequent integration without the safeguard that makes it dependable.",
    "takeaway": "Before copying a practice, identify the safeguards that make it work."
  },
  {
    "id": "web-001",
    "category": 2,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      7
    ],
    "passageId": null,
    "scenario": null,
    "question": "A page contains a clickable <div> that is styled to look like a button. What does a native <button> element provide without additional code?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-001-1",
        "text": "Keyboard activation and a role that assistive technology recognizes.",
        "explanation": "A button can be focused, responds to Enter and Space, and is announced as a button."
      },
      {
        "id": "web-001-2",
        "text": "Protection against repeated clicks while a network request is running.",
        "explanation": "The developer must handle repeated clicks for either element."
      },
      {
        "id": "web-001-3",
        "text": "Faster execution of the JavaScript function connected to the click.",
        "explanation": "The element type does not change how quickly the event handler runs."
      },
      {
        "id": "web-001-4",
        "text": "Validation of the data on the server before the click is processed.",
        "explanation": "HTML elements cannot perform server-side validation."
      }
    ],
    "correctOptionId": "web-001-1",
    "explanation": "Semantic elements carry meaning and built-in behavior. A div has no interactive role, is not focusable by default and does not react to the keyboard. All of this can be recreated with attributes and scripts, but the native element is simpler and more reliable.",
    "takeaway": "Choose the HTML element that matches the purpose, then style it."
  },
  {
    "id": "web-002",
    "category": 2,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      17
    ],
    "passageId": null,
    "scenario": null,
    "question": "A client sends a request to replace a delivery address, but the connection breaks before the response arrives. Why is a repeated PUT request generally safer than a repeated POST request here?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-002-1",
        "text": "PUT requests are encrypted, while POST requests are always sent as readable text.",
        "explanation": "Encryption comes from HTTPS and applies equally to both methods."
      },
      {
        "id": "web-002-2",
        "text": "PUT is defined as idempotent, so repeating it should leave the same final state.",
        "explanation": "Replacing the address twice with identical data has the same intended effect as doing it once."
      },
      {
        "id": "web-002-3",
        "text": "PUT is processed by the browser, so the server never receives a duplicate.",
        "explanation": "The server may well receive both requests. The point is that the result stays the same."
      },
      {
        "id": "web-002-4",
        "text": "PUT responses are guaranteed to arrive even when the connection is unstable.",
        "explanation": "No HTTP method can guarantee delivery of a response."
      }
    ],
    "correctOptionId": "web-002-2",
    "explanation": "After a timeout, the client cannot know whether the server completed the request. HTTP defines PUT as idempotent: several identical requests should have the same intended effect as one. POST has no such guarantee and is often used to create something new, so a repetition might create a second order. The server must of course implement the method as defined.",
    "takeaway": "Idempotent operations make retries safe when the outcome is unknown."
  },
  {
    "id": "web-003",
    "category": 2,
    "difficulty": "expert",
    "format": "concept",
    "relatedLessons": [
      9,
      14
    ],
    "passageId": null,
    "scenario": null,
    "question": "A site marks its session cookie as HttpOnly. An attacker's script nevertheless runs inside a page because of a separate flaw. Which statement describes the remaining risk most accurately?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-003-1",
        "text": "The script can read the cookie, but only when the connection uses unencrypted HTTP.",
        "explanation": "HttpOnly hides the cookie from scripts regardless of protocol. The Secure attribute concerns HTTPS."
      },
      {
        "id": "web-003-2",
        "text": "The script can neither read the cookie nor send any request while the user is signed in.",
        "explanation": "The attribute restricts reading. It does not stop scripts from making requests."
      },
      {
        "id": "web-003-3",
        "text": "The script cannot read the cookie, but the browser may attach it to requests the script makes.",
        "explanation": "HttpOnly blocks access through document.cookie. Requests to the site can still carry the cookie."
      },
      {
        "id": "web-003-4",
        "text": "The script can copy the cookie from the page source because the attribute hides only its name.",
        "explanation": "Cookies are not part of the page source, and the entire cookie is withheld from scripts."
      }
    ],
    "correctOptionId": "web-003-3",
    "explanation": "HttpOnly reduces the impact of cross-site scripting by making direct theft of the cookie harder. The script still runs within the site's own origin, where the browser treats its requests as coming from the page. Output encoding, input handling and a content security policy are therefore needed to prevent the script from running in the first place.",
    "takeaway": "A cookie attribute limits one kind of damage. It does not remove the underlying flaw."
  },
  {
    "id": "web-004",
    "category": 2,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      6,
      17
    ],
    "passageId": null,
    "scenario": "A business intelligence API can create a yearly sales report. The work takes about four minutes, while the client's connection closes after 60 seconds. Users currently see a timeout although the report is finished later.",
    "question": "Which API design handles this situation best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-004-1",
        "text": "Return 200 OK with an empty report and complete the file in the background.",
        "explanation": "The client would reasonably treat the empty content as the final result."
      },
      {
        "id": "web-004-2",
        "text": "Return 404 Not Found until the report exists so that the client keeps trying.",
        "explanation": "This suggests that the resource is unknown and hides the fact that work has started."
      },
      {
        "id": "web-004-3",
        "text": "Return 500 Internal Server Error so that the client repeats the full request.",
        "explanation": "Nothing has failed, and repetition would start the same expensive work again."
      },
      {
        "id": "web-004-4",
        "text": "Return 202 Accepted with a status address that the client can check later.",
        "explanation": "The code states that the request was accepted for processing and has not necessarily been completed."
      }
    ],
    "correctOptionId": "web-004-4",
    "explanation": "Long operations fit poorly into a single request and response. With an asynchronous pattern, the server creates a job, answers quickly with 202 and tells the client where the status can be read. When the job is done, that address leads to the finished report. The client no longer depends on one connection staying open.",
    "takeaway": "Separate accepting a long task from delivering its result."
  },
  {
    "id": "web-005",
    "category": 2,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      19,
      6
    ],
    "passageId": null,
    "scenario": "An online store will move to a new server with a new IP address on Saturday. Its DNS record has a time to live of 86,400 seconds. The old server will be switched off one hour after the change. The team wants nearly all visitors to reach the new server quickly.",
    "question": "Which preparation is most effective?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-005-1",
        "text": "Lower the time to live at the same moment as the address is changed on Saturday.",
        "explanation": "Resolvers may already have cached the old record with its 24-hour lifetime."
      },
      {
        "id": "web-005-2",
        "text": "Raise the time to live before the move so that resolvers fetch the address more often.",
        "explanation": "A longer lifetime makes resolvers keep the old address for longer."
      },
      {
        "id": "web-005-3",
        "text": "Reduce the TTL more than a day in advance, then switch the address on Saturday.",
        "explanation": "Resolvers that hold the old value need up to 24 hours before they learn the shorter lifetime."
      },
      {
        "id": "web-005-4",
        "text": "Restart the new server repeatedly so that resolvers discover its new address.",
        "explanation": "Resolvers follow cached DNS records. They do not detect server restarts."
      }
    ],
    "correctOptionId": "web-005-3",
    "explanation": "86,400 seconds is 24 hours. A resolver that cached the record just before a change may keep it for the whole period. If the lifetime is reduced to 300 seconds at least 24 hours in advance, old copies will have expired by Saturday, and the real change spreads within minutes. Keeping the old server running longer is a sensible additional safeguard, because some resolvers do not follow the rules exactly.",
    "takeaway": "DNS changes follow the lifetime that was cached earlier, so plan ahead."
  },
  {
    "id": "web-006",
    "category": 2,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      14
    ],
    "passageId": null,
    "scenario": "A note-taking website stores an unfinished draft of about 2 MB. The draft must still exist after the browser has been closed and reopened on the same device. The server never needs the draft.",
    "question": "Which browser storage option fits these requirements best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-006-1",
        "text": "LocalStorage",
        "explanation": "It keeps data between browser sessions and does not add the data to HTTP requests."
      },
      {
        "id": "web-006-2",
        "text": "SessionStorage",
        "explanation": "Its data belongs to a page session and is normally removed when the tab is closed."
      },
      {
        "id": "web-006-3",
        "text": "A cookie",
        "explanation": "Cookies are limited to roughly 4 KB each and are sent to the server with matching requests."
      },
      {
        "id": "web-006-4",
        "text": "A JavaScript variable",
        "explanation": "Variables disappear when the page is closed or reloaded."
      }
    ],
    "correctOptionId": "web-006-1",
    "explanation": "The requirements are persistence, a size of about 2 MB and no server involvement. LocalStorage typically allows about 5 MB per origin and survives a restart. It is unsuitable for secrets, because scripts on the page can read it, and users can delete it at any time.",
    "takeaway": "Choose browser storage by lifetime, size and whether the server needs the data."
  },
  {
    "id": "web-007",
    "category": 2,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      7
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which color does the text \"Home\" have?",
    "code": "<style>\n  #nav a { color: green; }\n  .menu a.active { color: orange; }\n  a { color: blue; }\n</style>\n\n<nav id=\"nav\" class=\"menu\">\n  <a class=\"active\" href=\"/\">Home</a>\n</nav>",
    "language": "html",
    "data": null,
    "options": [
      {
        "id": "web-007-1",
        "text": "Orange",
        "explanation": "This selector has two classes and one element, which is less specific than one ID."
      },
      {
        "id": "web-007-2",
        "text": "Blue",
        "explanation": "Source order matters only between rules that are equally specific."
      },
      {
        "id": "web-007-3",
        "text": "The browser's default link color",
        "explanation": "Author rules match this link, so the default color is overridden."
      },
      {
        "id": "web-007-4",
        "text": "Green",
        "explanation": "The selector contains an ID, which outranks any number of classes in the other selectors."
      }
    ],
    "correctOptionId": "web-007-4",
    "explanation": "Specificity is compared column by column: IDs, then classes, then elements. #nav a has the value 1-0-1, .menu a.active has 0-2-1, and a has 0-0-1. The first column already decides the result. The rule that comes last would win only if the specificity were equal.",
    "takeaway": "Compare specificity before source order."
  },
  {
    "id": "web-008",
    "category": 2,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      7,
      11
    ],
    "passageId": null,
    "scenario": null,
    "question": "In which order are the letters printed?",
    "code": "async function load() {\n  console.log(\"A\");\n  await null;\n  console.log(\"B\");\n}\n\nsetTimeout(() => console.log(\"C\"), 0);\nload();\nconsole.log(\"D\");",
    "language": "javascript",
    "data": null,
    "options": [
      {
        "id": "web-008-1",
        "text": "A, B, D, C",
        "explanation": "This assumes that await blocks the entire program. It pauses only the async function."
      },
      {
        "id": "web-008-2",
        "text": "A, D, B, C",
        "explanation": "Synchronous code finishes first, then the continuation after await, then the timer."
      },
      {
        "id": "web-008-3",
        "text": "C, A, D, B",
        "explanation": "A delay of 0 does not run the callback immediately. It waits in the task queue."
      },
      {
        "id": "web-008-4",
        "text": "A, D, C, B",
        "explanation": "Promise continuations are handled as microtasks, before the next timer task."
      }
    ],
    "correctOptionId": "web-008-2",
    "explanation": "setTimeout schedules C as a later task. load() starts synchronously and prints A. At await, the rest of the function is scheduled as a microtask, and control returns to the caller, which prints D. When the current script is finished, the microtask queue is emptied and B appears. Only then can the timer task print C.",
    "takeaway": "Synchronous code runs first, then microtasks, then the next task such as a timer."
  },
  {
    "id": "web-009",
    "category": 2,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      7
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does the visitor see in the paragraph after this script has run?",
    "code": "<p id=\"message\">Loading</p>\n<script>\n  const name = \"<b>Kim</b>\";\n  document.querySelector(\"#message\").textContent = \"Hi \" + name;\n</script>",
    "language": "html",
    "data": null,
    "options": [
      {
        "id": "web-009-1",
        "text": "Hi Kim, with Kim in bold",
        "explanation": "This would happen with innerHTML, which interprets the string as HTML."
      },
      {
        "id": "web-009-2",
        "text": "Hi <b>Kim</b>",
        "explanation": "textContent inserts the value as text, so the angle brackets become visible characters."
      },
      {
        "id": "web-009-3",
        "text": "Loading Hi Kim",
        "explanation": "Assigning textContent replaces the existing content of the element."
      },
      {
        "id": "web-009-4",
        "text": "Hi",
        "explanation": "Nothing is removed from the string. The tags are shown as ordinary text."
      }
    ],
    "correctOptionId": "web-009-2",
    "explanation": "The string contains characters that look like HTML. innerHTML would parse them and create a b element. textContent treats the entire value as text, which makes it the safer choice for values from users, because the value cannot create elements or scripts.",
    "takeaway": "Use textContent for text and reserve innerHTML for markup you control."
  },
  {
    "id": "web-010",
    "category": 2,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      6,
      17
    ],
    "passageId": null,
    "scenario": "A weather page at https://app.example calls an API at https://data.example. The browser console reports that the request was blocked by the CORS policy. The same API address returns correct data when it is called from a command-line tool.",
    "question": "What explains the difference?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-010-1",
        "text": "The API is offline, and the command-line tool displays an older stored response.",
        "explanation": "The CORS message concerns permission to read the response. Nothing suggests an outage."
      },
      {
        "id": "web-010-2",
        "text": "The page uses HTTPS, which prevents JavaScript from contacting other servers.",
        "explanation": "Pages served over HTTPS can call other HTTPS services when those services allow it."
      },
      {
        "id": "web-010-3",
        "text": "The command-line tool adds a password that the browser removes from the address.",
        "explanation": "No credentials are mentioned, and missing credentials would normally give another error."
      },
      {
        "id": "web-010-4",
        "text": "The response headers fail a cross-origin check enforced by the browser.",
        "explanation": "The command-line tool has no such rule, so it simply displays the response."
      }
    ],
    "correctOptionId": "web-010-4",
    "explanation": "The two addresses have different origins. Browsers let scripts read a cross-origin response only if the server permits it, for example through the Access-Control-Allow-Origin header. The correct solution is to configure the API or to call it through your own server. CORS protects users in browsers and does not replace access control on the API.",
    "takeaway": "CORS is a browser rule that is controlled by the responding server's headers."
  },
  {
    "id": "web-011",
    "category": 2,
    "difficulty": "expert",
    "format": "troubleshooting",
    "relatedLessons": [
      14,
      16
    ],
    "passageId": null,
    "scenario": "After each release, some returning visitors see a broken page, while new visitors see a correct one. The server sends index.html with \"Cache-Control: no-cache\" and app.js with \"Cache-Control: max-age=31536000\". The file name app.js is the same in every release.",
    "question": "Which change addresses the root cause while keeping the benefits of caching?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-011-1",
        "text": "Give the script a new file name based on its content in every release.",
        "explanation": "New HTML then refers to a new address, while unchanged files can stay cached for a year."
      },
      {
        "id": "web-011-2",
        "text": "Add max-age=31536000 to index.html so that both files have equal rules.",
        "explanation": "Visitors could then keep an old page for a year and miss new releases entirely."
      },
      {
        "id": "web-011-3",
        "text": "Ask returning visitors to clear their browser data after every release.",
        "explanation": "This moves a technical fault to the users and fails for everyone who misses the message."
      },
      {
        "id": "web-011-4",
        "text": "Remove all caching from both files so that every visit downloads everything.",
        "explanation": "This would hide the fault but gives up the performance benefit that should be kept."
      }
    ],
    "correctOptionId": "web-011-1",
    "explanation": "Returning visitors receive new HTML because no-cache requires revalidation. The browser still considers the old app.js fresh for a year and combines it with the new HTML. A content-based name such as app.4f9c2a.js makes the versions separate resources. The HTML controls which version is used, and long caching becomes safe.",
    "takeaway": "Cache versioned files for a long time and revalidate the page that points to them."
  },
  {
    "id": "web-012",
    "category": 2,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      7
    ],
    "passageId": null,
    "scenario": "A page has CSS rules for screens narrower than 600 pixels. On a phone, the page appears as a tiny version of the desktop layout, and the narrow rules are not applied. When a desktop browser window is made narrow, the rules work.",
    "question": "What is most likely missing?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-012-1",
        "text": "A separate HTML page created especially for phones.",
        "explanation": "One responsive page is enough. The rules already work in a narrow window."
      },
      {
        "id": "web-012-2",
        "text": "A JavaScript file that measures the screen every second.",
        "explanation": "Media queries respond to the viewport without a script."
      },
      {
        "id": "web-012-3",
        "text": "A viewport meta tag with width=device-width.",
        "explanation": "Without it, phones commonly lay out the page on a wide virtual viewport and shrink the result."
      },
      {
        "id": "web-012-4",
        "text": "A larger image file that fills the complete phone screen.",
        "explanation": "Image size does not decide whether the media query matches."
      }
    ],
    "correctOptionId": "web-012-3",
    "explanation": "Many phones use a virtual layout width of around 980 pixels for pages that do not declare a viewport. The condition for narrow screens is then false. With width=device-width, the layout width follows the device, and the media queries behave as intended.",
    "takeaway": "Responsive CSS needs a viewport that matches the device."
  },
  {
    "id": "web-013",
    "category": 2,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      7,
      17
    ],
    "passageId": null,
    "scenario": null,
    "question": "The browser can show the first text when both style sheets have been loaded. The duration of each download is constant. Which change would let the text appear earliest?",
    "code": null,
    "language": null,
    "data": "Resource   | Start (ms) | End (ms) | Discovered in\nindex.html | 0          | 200      | -\nstyle.css  | 200        | 500      | index.html\ntheme.css  | 500        | 900      | style.css\nphoto.jpg  | 200        | 850      | index.html",
    "options": [
      {
        "id": "web-013-1",
        "text": "Compress photo.jpg so that its download takes half as long as it does now.",
        "explanation": "The photo is not needed for the first text, so the text would still wait until 900 ms."
      },
      {
        "id": "web-013-2",
        "text": "Load photo.jpg after theme.css so that it starts when the style sheets are ready.",
        "explanation": "This moves the photo but leaves the chain of style sheets unchanged."
      },
      {
        "id": "web-013-3",
        "text": "Shorten the download of style.css by 100 ms and keep the current structure.",
        "explanation": "The chain would end at 800 ms, which is a smaller gain."
      },
      {
        "id": "web-013-4",
        "text": "Link both stylesheets from index.html so they can load together.",
        "explanation": "theme.css would then run from 200 to 600 ms, which removes 300 ms of waiting."
      }
    ],
    "correctOptionId": "web-013-4",
    "explanation": "The critical chain is index.html, style.css and theme.css, which ends at 900 ms. theme.css is discovered only after style.css has arrived. If both are referenced in the HTML, they start at 200 ms and end at 500 and 600 ms. The text can therefore appear at 600 ms. Optimizing a resource outside the critical chain does not improve the first text.",
    "takeaway": "Find the chain of dependencies first. Only changes on that chain improve the result."
  },
  {
    "id": "web-014",
    "category": 2,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      7,
      17
    ],
    "passageId": "p2",
    "scenario": null,
    "question": "Why did the first rebuilt version still give some visitors a poor experience?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-014-1",
        "text": "The server sent course information that had become outdated during the semester.",
        "explanation": "The passage says that descriptions change once per semester and mentions no outdated content."
      },
      {
        "id": "web-014-2",
        "text": "The older phones were unable to display HTML that had been created on a server.",
        "explanation": "Text appeared after about two seconds on the same phones."
      },
      {
        "id": "web-014-3",
        "text": "The page looked ready before the code that handled the button had been loaded.",
        "explanation": "Server-sent HTML appears early, while the button's behavior depended on JavaScript that arrived later."
      },
      {
        "id": "web-014-4",
        "text": "The API delivered every course again when visitors moved between two pages.",
        "explanation": "The passage describes navigation in the first version as smooth because only new data was fetched."
      }
    ],
    "correctOptionId": "web-014-3",
    "explanation": "The passage separates seeing content from being able to use it. Generating HTML on the server improved the first. The second still depended on downloading and running a script. Measuring only when text appears would have hidden this problem.",
    "takeaway": "Visible and usable are two different moments in the loading of a page."
  },
  {
    "id": "web-015",
    "category": 2,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      7,
      17
    ],
    "passageId": "p2",
    "scenario": null,
    "question": "The university adds an exam calendar. It is identical for all visitors, changes once a month and must be readable even when JavaScript fails. Which solution follows the reasoning in the final design?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "web-015-1",
        "text": "Add the calendar to the planning tool so that both can use the same client-side code.",
        "explanation": "Reading would then depend on JavaScript, and visitors would download code they do not need."
      },
      {
        "id": "web-015-2",
        "text": "Generate a static HTML page when the calendar changes and serve it from a cache.",
        "explanation": "Shared content that rarely changes needs neither client-side code nor new work for every visit."
      },
      {
        "id": "web-015-3",
        "text": "Let the browser build the calendar from the API each time the page is opened.",
        "explanation": "This repeats the weakness of the first version and fails when scripts do not run."
      },
      {
        "id": "web-015-4",
        "text": "Create the page on the server for every visit so that each visitor gets a private copy.",
        "explanation": "The content is identical for everyone, so repeated generation adds work without a benefit."
      }
    ],
    "correctOptionId": "web-015-2",
    "explanation": "The team chose a technique for each part according to how often it changes and how interactive it is. The calendar resembles the course descriptions: public, stable and mainly for reading. The planning tool is the exception because it reacts to continuous experiments by each student.",
    "takeaway": "Match the rendering method to how often content changes and how interactive it is."
  },
  {
    "id": "prog-001",
    "category": 3,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      15
    ],
    "passageId": null,
    "scenario": null,
    "question": "A program written in a statically typed, compiled language contains a call that passes text to a function expecting an integer. When is this mistake normally discovered?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-001-1",
        "text": "During compilation, before the program is run.",
        "explanation": "The compiler checks the types of the expressions and rejects the call."
      },
      {
        "id": "prog-001-2",
        "text": "When a user reaches that part of the program.",
        "explanation": "This is typical for dynamically typed languages, where many type checks happen at run time."
      },
      {
        "id": "prog-001-3",
        "text": "When the operating system loads the finished file.",
        "explanation": "The loader does not check the source program's function calls."
      },
      {
        "id": "prog-001-4",
        "text": "After the program ends and its memory is released.",
        "explanation": "No type check of this kind takes place at that point."
      }
    ],
    "correctOptionId": "prog-001-1",
    "explanation": "With static typing, the type of an expression is known before execution. The compiler can therefore reject incompatible operations without running the code. Such checks remove a class of errors, but they do not show that the logic is correct.",
    "takeaway": "Static type checks find type errors early. They do not prove correct logic."
  },
  {
    "id": "prog-002",
    "category": 3,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      11,
      16
    ],
    "passageId": null,
    "scenario": null,
    "question": "For a positive integer n, algorithm A takes n² steps and B takes 40n. Which conclusion follows from this cost model?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-002-1",
        "text": "A uses fewer steps for small inputs, but B uses fewer when n is larger than 40.",
        "explanation": "The curves meet at n = 40, because 40² and 40 · 40 are both 1,600."
      },
      {
        "id": "prog-002-2",
        "text": "B uses fewer steps for every positive input because its growth is linear.",
        "explanation": "For n = 10, A needs about 100 steps while B needs about 400."
      },
      {
        "id": "prog-002-3",
        "text": "A uses fewer steps for every input because its formula has no large constant.",
        "explanation": "For n = 100, A needs about 10,000 steps while B needs about 4,000."
      },
      {
        "id": "prog-002-4",
        "text": "Both use the same number of steps for large inputs because constants are ignored.",
        "explanation": "Big O ignores constant factors, but n² and n still grow at different rates."
      }
    ],
    "correctOptionId": "prog-002-1",
    "explanation": "Asymptotic complexity describes growth for large inputs. O(n) grows more slowly than O(n²), so B wins eventually. The constant factor decides where the change happens. Setting n² = 40n gives n = 40. This is why libraries sometimes use a simple algorithm for short lists and a more advanced one for long lists.",
    "takeaway": "Big O describes growth. Constants decide where one algorithm overtakes another."
  },
  {
    "id": "prog-003",
    "category": 3,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      16
    ],
    "passageId": null,
    "scenario": null,
    "question": "A test suite reaches 100% line coverage. Which conclusion is justified?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-003-1",
        "text": "Every possible input has been tested at least once.",
        "explanation": "One input may execute many lines, and most functions have far more inputs than tests."
      },
      {
        "id": "prog-003-2",
        "text": "Every line was executed at least once during the tests.",
        "explanation": "This is precisely what line coverage measures."
      },
      {
        "id": "prog-003-3",
        "text": "Every calculation in the program returns the correct result.",
        "explanation": "A line can run without any assertion checking its result."
      },
      {
        "id": "prog-003-4",
        "text": "Every combination of conditions has been evaluated.",
        "explanation": "That would require much stronger criteria than line coverage."
      }
    ],
    "correctOptionId": "prog-003-2",
    "explanation": "Coverage shows which code was run, not what was verified. A test without assertions can still increase coverage. Low coverage reveals untested areas, but high coverage must be combined with meaningful assertions, boundary cases and reviews.",
    "takeaway": "Coverage finds code that was never tested. It does not measure the quality of the tests."
  },
  {
    "id": "prog-004",
    "category": 3,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      13,
      16
    ],
    "passageId": null,
    "scenario": "An online store has a rule: orders of at least 500 kr have free shipping, while smaller orders pay 49 kr. Order values are whole kronor. A developer wrote the condition as \"total > 500\". The team wants a small set of tests that would reveal this type of mistake.",
    "question": "Which set of order values is most effective?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-004-1",
        "text": "100, 200 and 300",
        "explanation": "All three values are below the limit and give the same result with either operator."
      },
      {
        "id": "prog-004-2",
        "text": "600, 700 and 800",
        "explanation": "All three values are above the limit, so the faulty condition also passes."
      },
      {
        "id": "prog-004-3",
        "text": "499, 500 and 501",
        "explanation": "The value 500 separates > from >=, and its neighbors confirm both sides of the limit."
      },
      {
        "id": "prog-004-4",
        "text": "100, 450 and 900",
        "explanation": "Both sides are represented, but the limit itself is never tested."
      }
    ],
    "correctOptionId": "prog-004-3",
    "explanation": "The rule requires free shipping at exactly 500, but 500 > 500 is false. Only a test at the limit exposes the difference between > and >=. Boundary value analysis places tests where behavior changes, because comparison mistakes are common there.",
    "takeaway": "Test at the limit and directly on both sides of it."
  },
  {
    "id": "prog-005",
    "category": 3,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      11,
      16
    ],
    "passageId": null,
    "scenario": "A nightly program matches 200,000 payments with 300,000 invoices by invoice number. For each payment, it searches the unsorted invoice list from the beginning. The program needs several hours. Memory is plentiful, and invoice numbers are unique.",
    "question": "Which change gives the greatest improvement in how the running time grows?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-005-1",
        "text": "Stop each search as soon as the matching invoice is found in the invoice list.",
        "explanation": "This may halve the average search, but the work still grows with the product."
      },
      {
        "id": "prog-005-2",
        "text": "Sort the payments by amount and keep searching the invoices from the beginning.",
        "explanation": "Sorting by amount does not help a search by invoice number."
      },
      {
        "id": "prog-005-3",
        "text": "Rewrite the nested loops in a compiled language and keep the same algorithm.",
        "explanation": "A constant speedup helps, but the growth remains quadratic in character."
      },
      {
        "id": "prog-005-4",
        "text": "Build a hash map from invoice number to invoice and look up each payment in it.",
        "explanation": "Expected work falls from the product of the list lengths to roughly their sum."
      }
    ],
    "correctOptionId": "prog-005-4",
    "explanation": "The present method performs up to 200,000 × 300,000 = 60 billion comparisons. Building a hash map needs one pass over the invoices, and each payment then needs an expected constant-time lookup. That is around 500,000 basic operations. The price is additional memory, which is available here.",
    "takeaway": "Replacing repeated searches with an index often beats making each search faster."
  },
  {
    "id": "prog-006",
    "category": 3,
    "difficulty": "intermediate",
    "format": "code",
    "relatedLessons": [
      11,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which total is printed after the Python loop finishes?",
    "code": "total = 0\nfor number in range(1, 6):\n    if number % 2 == 1:\n        total = total + number\nprint(total)",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-006-1",
        "text": "15",
        "explanation": "This is the sum of all numbers from 1 to 5, without the condition."
      },
      {
        "id": "prog-006-2",
        "text": "6",
        "explanation": "This is the sum of the even numbers 2 and 4, which the condition skips."
      },
      {
        "id": "prog-006-3",
        "text": "9",
        "explanation": "The odd numbers from 1 to 5 are 1, 3 and 5, and their sum is 9."
      },
      {
        "id": "prog-006-4",
        "text": "4",
        "explanation": "This would be the result if the loop stopped before 5."
      }
    ],
    "correctOptionId": "prog-006-3",
    "explanation": "range(1, 6) produces 1, 2, 3, 4 and 5, because the end value is excluded. The condition is true for 1, 3 and 5. The total changes from 0 to 1, then to 4 and finally to 9.",
    "takeaway": "Python's range includes the start value and excludes the end value."
  },
  {
    "id": "prog-007",
    "category": 3,
    "difficulty": "intermediate",
    "format": "code",
    "relatedLessons": [
      12
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does JavaScript print after evaluating both operators?",
    "code": "const result = \"5\" + 3 - 2;\nconsole.log(result);",
    "language": "javascript",
    "data": null,
    "options": [
      {
        "id": "prog-007-1",
        "text": "51",
        "explanation": "\"5\" + 3 becomes the string \"53\", and subtraction converts it to the number 53 before 2 is removed."
      },
      {
        "id": "prog-007-2",
        "text": "6",
        "explanation": "This would require converting \"5\" to a number before the addition."
      },
      {
        "id": "prog-007-3",
        "text": "531",
        "explanation": "This would treat 3 - 2 as the first step, but + and - are evaluated from left to right."
      },
      {
        "id": "prog-007-4",
        "text": "NaN",
        "explanation": "The string \"53\" can be converted to a number, so the subtraction works."
      }
    ],
    "correctOptionId": "prog-007-1",
    "explanation": "The operators + and - have equal precedence and are evaluated from left to right. With one string operand, + joins text, which gives \"53\". The - operator works only with numbers here, so \"53\" is converted to 53. The final value is the number 51.",
    "takeaway": "In JavaScript, + can join text, while - converts its operands to numbers."
  },
  {
    "id": "prog-008",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      11,
      12
    ],
    "passageId": null,
    "scenario": null,
    "question": "What is printed for a after the two append operations?",
    "code": "a = [1, 2]\nb = a\nc = a[:]\nb.append(3)\nc.append(4)\nprint(a)",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-008-1",
        "text": "[1, 2]",
        "explanation": "This would be correct if b were an independent copy of the list."
      },
      {
        "id": "prog-008-2",
        "text": "[1, 2, 4]",
        "explanation": "c is a copy, so appending to it does not affect a."
      },
      {
        "id": "prog-008-3",
        "text": "[1, 2, 3, 4]",
        "explanation": "Only b shares the list with a. The slice created a separate list for c."
      },
      {
        "id": "prog-008-4",
        "text": "[1, 2, 3]",
        "explanation": "a and b refer to the same list, so the change through b is visible through a."
      }
    ],
    "correctOptionId": "prog-008-4",
    "explanation": "The assignment b = a copies a reference, not the list. The slice a[:] creates a new list with the same elements. Appending 3 through b changes the shared list. Appending 4 changes only the copy that c refers to.",
    "takeaway": "Assignment shares an object. A copy must be requested explicitly."
  },
  {
    "id": "prog-009",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      11,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "What pair of values does the final call to console.log display?",
    "code": "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst first = createCounter();\nconst second = createCounter();\n\nfirst();\nfirst();\nconsole.log(first(), second());",
    "language": "javascript",
    "data": null,
    "options": [
      {
        "id": "prog-009-1",
        "text": "3 4",
        "explanation": "This assumes that both functions share one count variable."
      },
      {
        "id": "prog-009-2",
        "text": "3 1",
        "explanation": "Each call to createCounter creates its own count, which its returned function remembers."
      },
      {
        "id": "prog-009-3",
        "text": "1 1",
        "explanation": "This assumes that count is reset to 0 every time the returned function is called."
      },
      {
        "id": "prog-009-4",
        "text": "2 0",
        "explanation": "This would be the output if the old value were returned, as with count++."
      }
    ],
    "correctOptionId": "prog-009-2",
    "explanation": "Every execution of createCounter creates a new scope. The returned function closes over the variable in that scope. first has been called three times when its value is printed, so it returns 3. second is called for the first time and returns 1.",
    "takeaway": "A closure keeps access to the variables of the call that created it."
  },
  {
    "id": "prog-010",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      12,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does this C# program print?",
    "code": "using System;\n\nclass Program\n{\n    static void Main()\n    {\n        double result = 7 / 2 * 2.0;\n        Console.WriteLine((int)result);\n    }\n}",
    "language": "csharp",
    "data": null,
    "options": [
      {
        "id": "prog-010-1",
        "text": "7",
        "explanation": "This would require the first division to use decimal numbers and give 3.5."
      },
      {
        "id": "prog-010-2",
        "text": "6",
        "explanation": "7 / 2 is an integer division with the result 3, and 3 * 2.0 is 6.0."
      },
      {
        "id": "prog-010-3",
        "text": "8",
        "explanation": "This would require 7 / 2 to be rounded up to 4, but the fraction is discarded."
      },
      {
        "id": "prog-010-4",
        "text": "1",
        "explanation": "This assumes that 2 * 2.0 is calculated first, but the operators are evaluated from left to right."
      }
    ],
    "correctOptionId": "prog-010-2",
    "explanation": "Division and multiplication have the same precedence and are evaluated from left to right. Both operands of the first division are integers, so the result is 3 and the fraction is lost. The value becomes a double only in the multiplication with 2.0. Storing the result in a double cannot restore the lost fraction.",
    "takeaway": "The types of the operands decide the kind of division, not the type of the variable."
  },
  {
    "id": "prog-011",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      11,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "What value reaches print when f(10) returns?",
    "code": "def f(n):\n    if n <= 1:\n        return n\n    return n + f(n - 3)\n\nprint(f(10))",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-011-1",
        "text": "21",
        "explanation": "This omits the value 1 that is returned by the base case."
      },
      {
        "id": "prog-011-2",
        "text": "55",
        "explanation": "This is the sum of all integers from 1 to 10, as if n were reduced by 1."
      },
      {
        "id": "prog-011-3",
        "text": "10",
        "explanation": "This would be the result without the recursive call."
      },
      {
        "id": "prog-011-4",
        "text": "22",
        "explanation": "The calls add 10, 7 and 4, and f(1) returns 1."
      }
    ],
    "correctOptionId": "prog-011-4",
    "explanation": "f(10) = 10 + f(7). f(7) = 7 + f(4). f(4) = 4 + f(1). The base case applies to f(1) and returns 1. When the calls return, the sums become 5, 12 and finally 22.",
    "takeaway": "Follow a recursive function down to its base case, then add the results on the way back."
  },
  {
    "id": "prog-012",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      12,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does JavaScript log for volume and the comparison involving theme?",
    "code": "const settings = { volume: 0, theme: \"\" };\n\nconst volume = settings.volume || 50;\nconst theme = settings.theme ?? \"dark\";\n\nconsole.log(volume, theme === \"\");",
    "language": "javascript",
    "data": null,
    "options": [
      {
        "id": "prog-012-1",
        "text": "50 true",
        "explanation": "|| replaces the falsy value 0, while ?? keeps the empty string because it is not null or undefined."
      },
      {
        "id": "prog-012-2",
        "text": "0 true",
        "explanation": "This would be correct if ?? had been used for the volume as well."
      },
      {
        "id": "prog-012-3",
        "text": "50 false",
        "explanation": "This assumes that ?? replaces an empty string with \"dark\"."
      },
      {
        "id": "prog-012-4",
        "text": "0 false",
        "explanation": "This reverses the behavior of both operators."
      }
    ],
    "correctOptionId": "prog-012-1",
    "explanation": "The operator || returns the right side when the left side is falsy. Both 0 and \"\" are falsy. The operator ?? returns the right side only for null and undefined. The volume therefore becomes 50 even though 0 was a valid choice, while the theme stays an empty string.",
    "takeaway": "Use ?? for default values when 0, false or an empty string are valid choices."
  },
  {
    "id": "prog-013",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      11
    ],
    "passageId": null,
    "scenario": null,
    "question": "How many iterations of the binary search loop run before the target is found?",
    "code": "values = [3, 8, 12, 17, 21, 30, 44]   // indexes 0 to 6\ntarget = 30\nlow = 0\nhigh = 6\n\nwhile low <= high:\n    middle = floor((low + high) / 2)\n    if values[middle] == target:\n        return middle\n    else if values[middle] < target:\n        low = middle + 1\n    else:\n        high = middle - 1",
    "language": "pseudocode",
    "data": null,
    "options": [
      {
        "id": "prog-013-1",
        "text": "1",
        "explanation": "The first middle element is 17, so one iteration is not enough."
      },
      {
        "id": "prog-013-2",
        "text": "3",
        "explanation": "Three iterations is the maximum for seven values, but this target is found earlier."
      },
      {
        "id": "prog-013-3",
        "text": "2",
        "explanation": "The search checks index 3 and then index 5, where it finds 30."
      },
      {
        "id": "prog-013-4",
        "text": "6",
        "explanation": "This is the number a linear search from the beginning would need."
      }
    ],
    "correctOptionId": "prog-013-3",
    "explanation": "The first middle is floor((0 + 6) / 2) = 3, where the value is 17. Because 17 is smaller than 30, low becomes 4. The next middle is floor((4 + 6) / 2) = 5, where the value is 30. The search ends after two passes. Binary search requires sorted data.",
    "takeaway": "Binary search halves the remaining range with every comparison."
  },
  {
    "id": "prog-014",
    "category": 3,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      12,
      16
    ],
    "passageId": null,
    "scenario": null,
    "question": "What appears on the console when read_age receives \"ten\"?",
    "code": "def read_age(text):\n    try:\n        return int(text)\n    except ValueError:\n        return -1\n    finally:\n        print(\"done\", end=\" \")\n\nprint(read_age(\"ten\"))",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-014-1",
        "text": "-1 done",
        "explanation": "The outer print can run only after the function, including finally, has ended."
      },
      {
        "id": "prog-014-2",
        "text": "done",
        "explanation": "The return value of the except block is kept, so print also receives -1."
      },
      {
        "id": "prog-014-3",
        "text": "-1",
        "explanation": "The finally block always runs here, even though the except block contains a return."
      },
      {
        "id": "prog-014-4",
        "text": "done -1",
        "explanation": "The finally block runs before the function hands the value -1 back to the caller."
      }
    ],
    "correctOptionId": "prog-014-4",
    "explanation": "int(\"ten\") raises a ValueError. The except block prepares the return value -1. Before the function actually returns, Python runs the finally block, which prints done and a space. Then the outer print shows -1. finally is useful for cleanup that must happen on every path.",
    "takeaway": "A finally block runs even when try or except has already reached a return."
  },
  {
    "id": "prog-015",
    "category": 3,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      11,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "What three lengths does Python print for these calls to add_item?",
    "code": "def add_item(item, basket=[]):\n    basket.append(item)\n    return len(basket)\n\nprint(add_item(\"pen\"), add_item(\"cup\", []), add_item(\"bag\"))",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-015-1",
        "text": "1 1 1",
        "explanation": "This assumes that a new default list is created for every call."
      },
      {
        "id": "prog-015-2",
        "text": "1 2 3",
        "explanation": "This assumes that all three calls share one list, but the second passes a new one."
      },
      {
        "id": "prog-015-3",
        "text": "1 1 2",
        "explanation": "The first and third calls share the default list, while the second call uses its own list."
      },
      {
        "id": "prog-015-4",
        "text": "1 1 3",
        "explanation": "The item from the second call was placed in a different list and is not counted here."
      }
    ],
    "correctOptionId": "prog-015-3",
    "explanation": "Python evaluates a default value once, when the function is defined. The first call puts pen into this list and returns 1. The second call receives a new list and returns 1. The third call uses the default list again, which already contains pen, so the length becomes 2. A common solution is to use None as the default and create the list inside the function.",
    "takeaway": "Avoid mutable default arguments in Python, because they are shared between calls."
  },
  {
    "id": "prog-016",
    "category": 3,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      12
    ],
    "passageId": null,
    "scenario": null,
    "question": "What is logged for the original object after the copy is modified?",
    "code": "const original = { name: \"Ada\", tags: [\"admin\"] };\nconst copy = { ...original };\n\ncopy.name = \"Bo\";\ncopy.tags.push(\"editor\");\n\nconsole.log(original.name, original.tags.length);",
    "language": "javascript",
    "data": null,
    "options": [
      {
        "id": "prog-016-1",
        "text": "Ada 1",
        "explanation": "This would require the array to be copied as well, which the spread syntax does not do."
      },
      {
        "id": "prog-016-2",
        "text": "Ada 2",
        "explanation": "The name belongs to each object separately, but both objects refer to the same tags array."
      },
      {
        "id": "prog-016-3",
        "text": "Bo 2",
        "explanation": "This assumes that copy and original are the same object."
      },
      {
        "id": "prog-016-4",
        "text": "Bo 1",
        "explanation": "This gives the opposite of the actual behavior for both properties."
      }
    ],
    "correctOptionId": "prog-016-2",
    "explanation": "The spread syntax creates a new object and copies the top-level properties. For tags, the copied value is a reference to the same array. Assigning copy.name changes only the new object, while push changes the shared array. A nested structure needs a deep copy, for example with structuredClone, or updates that create new arrays.",
    "takeaway": "A shallow copy separates the outer object but shares the nested ones."
  },
  {
    "id": "prog-017",
    "category": 3,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      13,
      15
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does this C17 program print?",
    "code": "#include <stdio.h>\n\nvoid update(int a, int *b)\n{\n    a = a + 5;\n    *b = *b + a;\n}\n\nint main(void)\n{\n    int x = 2;\n    int y = 3;\n    update(x, &y);\n    update(x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
    "language": "c",
    "data": null,
    "options": [
      {
        "id": "prog-017-1",
        "text": "2 17",
        "explanation": "x is never changed, while each call adds 7 to y."
      },
      {
        "id": "prog-017-2",
        "text": "12 22",
        "explanation": "This assumes that the changes to a are written back to x."
      },
      {
        "id": "prog-017-3",
        "text": "2 10",
        "explanation": "This is the state after one call, but the function is called twice."
      },
      {
        "id": "prog-017-4",
        "text": "2 3",
        "explanation": "This assumes that the change through the pointer is also local to the function."
      }
    ],
    "correctOptionId": "prog-017-1",
    "explanation": "The first parameter receives a copy of x. Inside each call, a becomes 2 + 5 = 7, but x stays 2. The second parameter receives the address of y, so *b refers to y itself. After the first call y is 3 + 7 = 10, and after the second call it is 10 + 7 = 17.",
    "takeaway": "C passes arguments by value. Passing an address lets a function change the caller's variable."
  },
  {
    "id": "prog-018",
    "category": 3,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      11,
      13
    ],
    "passageId": null,
    "scenario": null,
    "question": "How does the number of executions of the marked line grow when n becomes large?",
    "code": "def pairs(n):\n    count = 0\n    for i in range(n):\n        step = 1\n        while step < n:\n            count += 1      # marked line\n            step = step * 2\n    return count",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-018-1",
        "text": "Proportional to n log n",
        "explanation": "The outer loop runs n times, and the inner loop needs about log₂ n doublings."
      },
      {
        "id": "prog-018-2",
        "text": "Proportional to n²",
        "explanation": "This would be correct if step were increased by 1 instead of being doubled."
      },
      {
        "id": "prog-018-3",
        "text": "Proportional to log n",
        "explanation": "This describes a single run of the inner loop and leaves out the outer loop."
      },
      {
        "id": "prog-018-4",
        "text": "Proportional to 2ⁿ",
        "explanation": "The variable step doubles, but the loop ends as soon as step reaches n."
      }
    ],
    "correctOptionId": "prog-018-1",
    "explanation": "The outer loop runs n times. In the inner loop, step takes the values 1, 2, 4, 8 and so on until it reaches n, which happens after about log₂ n steps. For n = 8 there are 8 · 3 = 24 executions, and for n = 16 there are 16 · 4 = 64. Independent nested loops are multiplied.",
    "takeaway": "A loop variable that doubles gives logarithmic growth."
  },
  {
    "id": "prog-019",
    "category": 3,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      11,
      12
    ],
    "passageId": null,
    "scenario": "A developer wants to remove all even numbers from the list [2, 4, 6, 7]. The Python 3 program should leave [7], but the result is [4, 7].",
    "question": "What causes the incorrect result?",
    "code": "numbers = [2, 4, 6, 7]\nfor n in numbers:\n    if n % 2 == 0:\n        numbers.remove(n)",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "prog-019-1",
        "text": "The remove method deletes the last matching element instead of the first one.",
        "explanation": "remove deletes the first matching element. Every value occurs only once here anyway."
      },
      {
        "id": "prog-019-2",
        "text": "Removal shifts later items left as the loop advances.",
        "explanation": "After 2 is removed, 4 moves to the position that the loop has already passed."
      },
      {
        "id": "prog-019-3",
        "text": "The remainder operator gives an incorrect result for the number 4 in the list.",
        "explanation": "4 % 2 is 0. The number 4 is never tested by the loop."
      },
      {
        "id": "prog-019-4",
        "text": "The loop works on a copy, so changes to the list are visible only afterwards.",
        "explanation": "The loop works on the list itself, and this is the reason for the problem."
      }
    ],
    "correctOptionId": "prog-019-2",
    "explanation": "The loop first reads position 0 and removes 2. The list becomes [4, 6, 7], but the loop continues at position 1 and reads 6. After that removal the list is [4, 7], and the loop would continue at position 2, which no longer exists. A list comprehension such as [n for n in numbers if n % 2 != 0] creates a new list and avoids the problem.",
    "takeaway": "Do not change the length of a list while you are iterating over it."
  },
  {
    "id": "prog-020",
    "category": 3,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      14,
      16
    ],
    "passageId": "p3",
    "scenario": null,
    "question": "Why did the original tests fail to detect the missing customer number?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-020-1",
        "text": "The tests measured response time and contained no check of the calculated price.",
        "explanation": "The passage does not say this. It explains the gap through single calls in new instances."
      },
      {
        "id": "prog-020-2",
        "text": "The tests used weights and destinations that the shipping company did not support.",
        "explanation": "Nothing in the passage suggests invalid test data."
      },
      {
        "id": "prog-020-3",
        "text": "Each test started fresh and stopped before the first cache hit.",
        "explanation": "The fault required two calls with different customers in the same running program."
      },
      {
        "id": "prog-020-4",
        "text": "The tests were run against the external system, which already had the new discount.",
        "explanation": "The passage describes no such dependency as a cause."
      }
    ],
    "correctOptionId": "prog-020-3",
    "explanation": "Memoization introduces state that lives between calls. The fault is visible only when one call influences a later one. Tests that always begin with an empty dictionary examine the calculation but not the caching. The team therefore added tests that make two connected calls.",
    "takeaway": "When code remembers something, test sequences of calls and not only single calls."
  },
  {
    "id": "prog-021",
    "category": 3,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      14,
      16
    ],
    "passageId": "p3",
    "scenario": null,
    "question": "The company builds a second function for the estimated delivery day. The estimate may be up to ten minutes old, and the source system has no version numbers. Which conclusion follows best from the trade-offs in the passage?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "prog-021-1",
        "text": "The version solution must be reused because it proved to be correct for the prices.",
        "explanation": "It depends on a version number, which the source system does not provide."
      },
      {
        "id": "prog-021-2",
        "text": "Results should be stored until restart because estimates matter less than prices.",
        "explanation": "That could exceed the limit of ten minutes by many hours."
      },
      {
        "id": "prog-021-3",
        "text": "Results should not be stored because the first attempt produced incorrect prices.",
        "explanation": "That fault came from an incomplete key and outdated values, not from caching as such."
      },
      {
        "id": "prog-021-4",
        "text": "A short lifetime is reasonable because a limited delay is acceptable for this value.",
        "explanation": "The weakness of a lifetime is temporary staleness, which this requirement explicitly allows."
      }
    ],
    "correctOptionId": "prog-021-4",
    "explanation": "The passage compares precision, simplicity and staleness. For prices, five minutes of incorrect values were unacceptable, so the team paid four milliseconds for each lookup. The new function tolerates ten minutes and lacks versions. A lifetime shorter than ten minutes and a complete key fit these conditions.",
    "takeaway": "Choose how to refresh a cache by asking how old the answer may be."
  },
  {
    "id": "db-001",
    "category": 4,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "A customer table uses customer_id as its primary key. Every customer must supply a non-null email. Which additional constraint prevents two rows from storing the same email?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-001-1",
        "text": "A second primary key on email",
        "explanation": "A table can have only one primary key, although that key may contain several columns."
      },
      {
        "id": "db-001-2",
        "text": "A foreign key on email",
        "explanation": "A foreign key requires a value to exist in a referenced table. It does not make it unique."
      },
      {
        "id": "db-001-3",
        "text": "A UNIQUE constraint on email",
        "explanation": "It prevents duplicate values, while customer_id remains the primary identifier."
      },
      {
        "id": "db-001-4",
        "text": "A CHECK constraint that email contains @",
        "explanation": "This tests the format of each row but allows two rows with the same address."
      }
    ],
    "correctOptionId": "db-001-3",
    "explanation": "The primary key identifies each row and may not contain NULL. Other columns can also be required to be unique with a UNIQUE constraint. Declaring the rule in the database protects the data even when several applications write to the same table.",
    "takeaway": "Use one primary key for identity and UNIQUE constraints for other unique values."
  },
  {
    "id": "db-002",
    "category": 4,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "A table stores employee_id, department_id and department_name. The department name depends on the department. Which principle of normalization is violated when employee_id is the primary key?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-002-1",
        "text": "Third normal form, because a non-key column depends on another non-key column.",
        "explanation": "employee_id determines department_id, which in turn determines department_name."
      },
      {
        "id": "db-002-2",
        "text": "First normal form, because the table contains more than one column of text.",
        "explanation": "First normal form concerns single values in each field, not the number of text columns."
      },
      {
        "id": "db-002-3",
        "text": "Second normal form, because the name depends on only a part of a composite key.",
        "explanation": "The key has one column, so a partial dependency is impossible."
      },
      {
        "id": "db-002-4",
        "text": "Referential integrity, because two employees may work in the same department.",
        "explanation": "Several employees can correctly refer to the same department."
      }
    ],
    "correctOptionId": "db-002-1",
    "explanation": "This is a transitive dependency: employee_id → department_id → department_name. The name is repeated for every employee in the department, and changing it requires many updates. Moving department_id and department_name to a separate table removes the redundancy, while employee rows keep the reference.",
    "takeaway": "In third normal form, non-key columns depend on the key and not on each other."
  },
  {
    "id": "db-003",
    "category": 4,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "A database confirms that a transaction is committed. One second later, the server loses power. After the restart, the change is still present. Which ACID property does this demonstrate?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-003-1",
        "text": "Atomicity",
        "explanation": "This property means that all parts of a transaction take effect or none of them do."
      },
      {
        "id": "db-003-2",
        "text": "Consistency",
        "explanation": "This property concerns valid states according to rules and constraints."
      },
      {
        "id": "db-003-3",
        "text": "Isolation",
        "explanation": "This property concerns how transactions that run at the same time affect each other."
      },
      {
        "id": "db-003-4",
        "text": "Durability",
        "explanation": "Committed changes survive a crash, commonly because they were written to a log on persistent storage."
      }
    ],
    "correctOptionId": "db-003-4",
    "explanation": "The transaction had already been completed, so the question is whether its result survives a failure. That is durability. Databases commonly write a log record to persistent storage before they confirm the commit. After a crash, the log is used to restore committed changes.",
    "takeaway": "Durability means that a confirmed commit survives a failure."
  },
  {
    "id": "db-004",
    "category": 4,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": "An order table has millions of rows. The most common query finds the latest orders for one customer: it filters on customer_id with equality and sorts by order_date. The table has no index apart from the primary key order_id.",
    "question": "Which index supports this query best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-004-1",
        "text": "An index on (order_date, customer_id)",
        "explanation": "The entries are arranged by date first, so one customer's orders are spread through the index."
      },
      {
        "id": "db-004-2",
        "text": "An index on (customer_id, order_date)",
        "explanation": "Rows for one customer are found together and already sorted by date."
      },
      {
        "id": "db-004-3",
        "text": "An index on (order_date)",
        "explanation": "This helps date searches but must examine orders from all customers."
      },
      {
        "id": "db-004-4",
        "text": "A second index on (order_id)",
        "explanation": "The query neither filters nor sorts by order_id, and the primary key already covers it."
      }
    ],
    "correctOptionId": "db-004-2",
    "explanation": "In a composite B-tree index, entries are sorted by the first column and then by the second. Equality on customer_id selects one continuous section, within which the dates are already in order. The database can read the last few entries and stop. Each index also takes space and makes writes slower, so it should serve an important query.",
    "takeaway": "In a composite index, place equality columns before the column used for sorting."
  },
  {
    "id": "db-005",
    "category": 4,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      18,
      20
    ],
    "passageId": null,
    "scenario": "A concert has one remaining ticket. Two web servers handle two customers at the same time. Each server reads \"available = 1\", decides that the sale is allowed and then writes \"available = 0\". Both customers receive a confirmation.",
    "question": "Which solution handles the problem most reliably and with little delay?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-005-1",
        "text": "Read the number twice in the application and compare the values before writing.",
        "explanation": "Both servers can still read 1 twice before either of them writes."
      },
      {
        "id": "db-005-2",
        "text": "Decrement only where available > 0 and require one updated row.",
        "explanation": "The database performs the check and the change as one operation, so the second update affects no row."
      },
      {
        "id": "db-005-3",
        "text": "Refresh the page more often so that customers see the latest number of tickets.",
        "explanation": "A fresh page reduces confusion but does not control two simultaneous purchases."
      },
      {
        "id": "db-005-4",
        "text": "Let each web server keep its own counter and synchronize the counters every minute.",
        "explanation": "The servers would work with different information for up to a minute, which makes the problem worse."
      }
    ],
    "correctOptionId": "db-005-2",
    "explanation": "This is a race condition: the check and the write are separate, so another transaction can come in between. The statement UPDATE tickets SET available = available - 1 WHERE id = 7 AND available > 0 combines the two. The application confirms the purchase only if one row was updated. A row lock or a serializable transaction with retries can also work, but with more waiting or more complexity.",
    "takeaway": "Let the database check and change a shared value in one atomic step."
  },
  {
    "id": "db-006",
    "category": 4,
    "difficulty": "intermediate",
    "format": "code",
    "relatedLessons": [
      18,
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "What does this SQL query return?",
    "code": "-- orders\n-- id | discount\n--  1 | 10\n--  2 | NULL\n--  3 | 0\n--  4 | NULL\n\nSELECT COUNT(*), COUNT(discount) FROM orders;",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-006-1",
        "text": "4 and 4",
        "explanation": "This assumes that COUNT(discount) also counts missing values."
      },
      {
        "id": "db-006-2",
        "text": "2 and 2",
        "explanation": "COUNT(*) includes rows even when some of their columns are NULL."
      },
      {
        "id": "db-006-3",
        "text": "4 and 1",
        "explanation": "The value 0 is a real value and is therefore counted."
      },
      {
        "id": "db-006-4",
        "text": "4 and 2",
        "explanation": "COUNT(*) counts rows, while COUNT(discount) counts only values that are not NULL."
      }
    ],
    "correctOptionId": "db-006-4",
    "explanation": "The table has four rows, so COUNT(*) is 4. The discount column has the values 10 and 0 and two NULLs. COUNT(discount) counts the two known values. Zero means that the discount is known to be 0, while NULL means that no value is recorded.",
    "takeaway": "COUNT(*) counts rows. COUNT(column) ignores NULL."
  },
  {
    "id": "db-007",
    "category": 4,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      18,
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "A manager wants a list of all customers, including those without orders in 2026. Which statement about this SQL query is correct?",
    "code": "SELECT c.name, o.id\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.order_year = 2026;",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-007-1",
        "text": "Customers without orders in 2026 are removed by the WHERE condition.",
        "explanation": "For them, order_year is NULL or another year, so the condition is not true."
      },
      {
        "id": "db-007-2",
        "text": "All customers are included because LEFT JOIN keeps every row of the left table.",
        "explanation": "The join keeps them at first, but WHERE filters the joined rows afterwards."
      },
      {
        "id": "db-007-3",
        "text": "Only customers without any orders are included because their order columns are NULL.",
        "explanation": "These rows are removed, because NULL = 2026 is not true."
      },
      {
        "id": "db-007-4",
        "text": "The query is invalid because WHERE cannot refer to the right table of a LEFT JOIN.",
        "explanation": "The reference is allowed. It simply changes the result."
      }
    ],
    "correctOptionId": "db-007-1",
    "explanation": "Logically, the join is formed first and WHERE is applied to its result. Rows without a matching order have NULL in the order columns, and the comparison is then unknown. To keep all customers, the condition must be moved to the join: ON o.customer_id = c.id AND o.order_year = 2026.",
    "takeaway": "A WHERE condition on the right table can turn a LEFT JOIN into an inner join."
  },
  {
    "id": "db-008",
    "category": 4,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      18,
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which cities does this SQL query return?",
    "code": "-- sales\n-- city   | amount\n-- Lund   | 300\n-- Lund   | 250\n-- Malmö  | 600\n-- Umeå   | 200\n-- Umeå   | 100\n-- Umeå   | 150\n\nSELECT city\nFROM sales\nWHERE amount >= 150\nGROUP BY city\nHAVING COUNT(*) >= 2;",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-008-1",
        "text": "Umeå",
        "explanation": "This would be correct if HAVING required three rows and nothing were filtered out."
      },
      {
        "id": "db-008-2",
        "text": "Lund, Malmö and Umeå",
        "explanation": "Malmö has only one row, so it does not satisfy the HAVING condition."
      },
      {
        "id": "db-008-3",
        "text": "Lund and Umeå",
        "explanation": "After the filter, both cities have two rows, while Malmö has one."
      },
      {
        "id": "db-008-4",
        "text": "Lund",
        "explanation": "Umeå still has two rows of at least 150: 200 and 150."
      }
    ],
    "correctOptionId": "db-008-3",
    "explanation": "WHERE removes the row with 100 before the groups are formed. The groups then contain Lund with 300 and 250, Malmö with 600, and Umeå with 200 and 150. HAVING tests the finished groups and keeps those with at least two rows.",
    "takeaway": "WHERE filters rows before grouping. HAVING filters the groups."
  },
  {
    "id": "db-009",
    "category": 4,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which rows does this SQL query return?",
    "code": "-- products\n-- id | discount\n--  1 | 10\n--  2 | 20\n--  3 | NULL\n\nSELECT id FROM products WHERE discount <> 10;",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-009-1",
        "text": "Rows 2 and 3",
        "explanation": "This treats NULL as an ordinary value that differs from 10."
      },
      {
        "id": "db-009-2",
        "text": "Only row 3",
        "explanation": "Row 2 clearly satisfies the condition because 20 differs from 10."
      },
      {
        "id": "db-009-3",
        "text": "Rows 1, 2 and 3",
        "explanation": "Row 1 has the value 10 and therefore does not satisfy the condition."
      },
      {
        "id": "db-009-4",
        "text": "Only row 2",
        "explanation": "20 <> 10 is true, while the comparison with NULL is unknown."
      }
    ],
    "correctOptionId": "db-009-4",
    "explanation": "SQL uses three-valued logic: true, false and unknown. WHERE keeps only rows for which the condition is true. NULL <> 10 is unknown, because the missing value might be 10. To include missing values, add OR discount IS NULL.",
    "takeaway": "A comparison with NULL is unknown, so use IS NULL when missing values matter."
  },
  {
    "id": "db-010",
    "category": 4,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "How many rows does this SQL query return?",
    "code": "-- orders: id          payments: id | order_id\n--         1                      1 | 1\n--         2                      2 | 1\n--         3                      3 | 2\n--                                4 | NULL\n\nSELECT o.id, p.id\nFROM orders AS o\nINNER JOIN payments AS p ON p.order_id = o.id;",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-010-1",
        "text": "2",
        "explanation": "This counts the orders that have payments, not the matching pairs."
      },
      {
        "id": "db-010-2",
        "text": "4",
        "explanation": "Payment 4 has NULL as its order and therefore matches no order."
      },
      {
        "id": "db-010-3",
        "text": "3",
        "explanation": "Order 1 matches two payments and order 2 matches one."
      },
      {
        "id": "db-010-4",
        "text": "12",
        "explanation": "This is the number of all combinations, as in a cross join without a condition."
      }
    ],
    "correctOptionId": "db-010-3",
    "explanation": "An inner join returns one row for every pair that satisfies the condition. The pairs are order 1 with payment 1, order 1 with payment 2, and order 2 with payment 3. Order 3 has no payment and disappears. If an order total were summed after such a join, order 1 would be counted twice.",
    "takeaway": "A join returns matching pairs, so one row can appear several times."
  },
  {
    "id": "db-011",
    "category": 4,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "How many rows does this standard SQL query return?",
    "code": "-- students: id        blocked: student_id\n--           1                  2\n--           2                  NULL\n--           3\n\nSELECT id\nFROM students\nWHERE id NOT IN (SELECT student_id FROM blocked);",
    "language": "sql",
    "data": null,
    "options": [
      {
        "id": "db-011-1",
        "text": "1",
        "explanation": "Student 2 is false and the others are unknown, so no student satisfies the condition."
      },
      {
        "id": "db-011-2",
        "text": "0",
        "explanation": "The NULL in the subquery means that NOT IN can never become true for any student."
      },
      {
        "id": "db-011-3",
        "text": "2",
        "explanation": "This would be correct if the blocked table did not contain NULL."
      },
      {
        "id": "db-011-4",
        "text": "3",
        "explanation": "Student 2 is found in the list, and the others are not known to be absent."
      }
    ],
    "correctOptionId": "db-011-2",
    "explanation": "For student 1, the condition means 1 <> 2 AND 1 <> NULL. The first part is true, the second is unknown, and the whole is unknown. The same applies to student 3. For student 2, the first part is false. WHERE keeps only true, so no rows are returned. NOT EXISTS or a filter with IS NOT NULL gives the intended result.",
    "takeaway": "Avoid NOT IN with a subquery that may return NULL. NOT EXISTS is safer."
  },
  {
    "id": "db-012",
    "category": 4,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": "A university imports old course registrations into a new database. The import stops with a foreign key error at the row with student_id 4471. The registration row itself has valid values in all of its columns.",
    "question": "What should be checked first?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-012-1",
        "text": "Whether student 4471 exists in the referenced student table.",
        "explanation": "The foreign key requires a matching student before the registration is accepted."
      },
      {
        "id": "db-012-2",
        "text": "Whether the registration table has enough indexes for the import.",
        "explanation": "Missing indexes can make an import slow, but they do not cause this error."
      },
      {
        "id": "db-012-3",
        "text": "Whether student 4471 has registered for more than one course.",
        "explanation": "Several registrations for one student are normal in this table."
      },
      {
        "id": "db-012-4",
        "text": "Whether the course name is longer than the names of other courses.",
        "explanation": "Text length has nothing to do with a reference to a student."
      }
    ],
    "correctOptionId": "db-012-1",
    "explanation": "Referential integrity means that a foreign key value must refer to an existing row. The usual cause in an import is the wrong order or missing data in the parent table. Importing the students first, and investigating missing ones, solves the problem without removing the protection.",
    "takeaway": "Import parent rows before the rows that refer to them."
  },
  {
    "id": "db-013",
    "category": 4,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "This plan belongs to a query that filters on customer_id and takes nine seconds. Which conclusion does the plan support best?",
    "code": null,
    "language": null,
    "data": "Step | Operation           | Rows read | Rows returned\n1    | Full scan of orders | 5,000,000 | 40\n2    | Sort by order_date  | 40        | 40\n3    | Return result       | 40        | 40",
    "options": [
      {
        "id": "db-013-1",
        "text": "A suitable index on customer_id could avoid reading almost the entire table.",
        "explanation": "Five million rows are examined in order to find 40, which is highly selective."
      },
      {
        "id": "db-013-2",
        "text": "The sort in step 2 is the main cost because it handles all of the table's rows.",
        "explanation": "The sort receives only 40 rows, which is a very small amount of work."
      },
      {
        "id": "db-013-3",
        "text": "The query returns too many rows to be displayed quickly in the application.",
        "explanation": "Only 40 rows are returned."
      },
      {
        "id": "db-013-4",
        "text": "The orders table should be deleted and created again without a primary key.",
        "explanation": "Removing the key would harm integrity and would not help the search."
      }
    ],
    "correctOptionId": "db-013-1",
    "explanation": "A large difference between rows read and rows returned is a typical sign of a missing index. Only one row in 125,000 is relevant here. With an index on customer_id, the database can go directly to the matching rows. The effect should then be verified with a new plan and a new measurement.",
    "takeaway": "Compare rows read with rows returned to find wasted work in a query plan."
  },
  {
    "id": "db-014",
    "category": 4,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      18,
      20
    ],
    "passageId": "p4",
    "scenario": null,
    "question": "Why could the total be wrong although every transfer was atomic?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-014-1",
        "text": "The program added amounts from transfers that were later cancelled.",
        "explanation": "The passage states that the program never read uncommitted data."
      },
      {
        "id": "db-014-2",
        "text": "The program read different accounts at different points in time.",
        "explanation": "The transfer took place between two reads, so the report combined the state before it with the state after it."
      },
      {
        "id": "db-014-3",
        "text": "The transfer changed one account but failed to change the other.",
        "explanation": "Atomicity rules this out, and the accounts were correct afterwards."
      },
      {
        "id": "db-014-4",
        "text": "The program rounded the balance of each account before adding it.",
        "explanation": "The passage does not mention rounding."
      }
    ],
    "correctOptionId": "db-014-2",
    "explanation": "Atomicity guarantees that a transfer happens completely or not at all. It does not guarantee that a long reading operation sees a single moment. The report saw account 100 before the withdrawal and account 900 after the deposit. The missing property was a consistent view for the entire report.",
    "takeaway": "Atomic writes do not automatically give a long read a consistent picture."
  },
  {
    "id": "db-015",
    "category": 4,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      18,
      20
    ],
    "passageId": "p4",
    "scenario": null,
    "question": "A colleague suggests running the report on a replica instead of using a snapshot. Which evaluation is best supported by the passage?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "db-015-1",
        "text": "It solves both problems, because a replica contains only transfers that are finished.",
        "explanation": "The original program also read only committed data, and the total was still wrong."
      },
      {
        "id": "db-015-2",
        "text": "It makes the result worse, because a replica cannot store the balances of all accounts.",
        "explanation": "A replica normally contains a copy of the data. The passage claims nothing else."
      },
      {
        "id": "db-015-3",
        "text": "It shifts load, but ongoing updates still require a consistent read.",
        "explanation": "The passage says that the same problem can occur on the replica while the table is being read."
      },
      {
        "id": "db-015-4",
        "text": "It is equivalent to locking the table, because customers must wait for the report.",
        "explanation": "Reading from a replica does not have to block transfers in the main database."
      }
    ],
    "correctOptionId": "db-015-3",
    "explanation": "Load and consistency are separate questions. A replica answers the first by moving the work. A snapshot answers the second by fixing one point in time. The two can be combined: a snapshot transaction on a replica reduces the load and gives a coherent, slightly older result.",
    "takeaway": "Decide separately where a query runs and which moment it should describe."
  },
  {
    "id": "sys-001",
    "category": 5,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      14
    ],
    "passageId": null,
    "scenario": null,
    "question": "A student writes for an hour without saving the document. The power fails, and the text is gone, while older files remain. Which difference explains this?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-001-1",
        "text": "RAM is slower than storage, so the text had not yet reached the processor.",
        "explanation": "RAM is much faster than storage, and speed is not the cause here."
      },
      {
        "id": "sys-001-2",
        "text": "RAM stores only programs, while documents are never placed in it.",
        "explanation": "Open documents are held in RAM together with the programs that use them."
      },
      {
        "id": "sys-001-3",
        "text": "RAM moves its contents to storage automatically when the power disappears.",
        "explanation": "Ordinary RAM has no such protection, which is why the text was lost."
      },
      {
        "id": "sys-001-4",
        "text": "RAM needs power to keep its contents, while persistent storage does not.",
        "explanation": "The unsaved text existed only in volatile memory."
      }
    ],
    "correctOptionId": "sys-001-4",
    "explanation": "A program works with data in RAM because it is fast. Saving copies the data to persistent storage such as an SSD. Automatic saving reduces the risk by making this copy regularly.",
    "takeaway": "Working memory is temporary. Saving moves data to storage that survives a power loss."
  },
  {
    "id": "sys-002",
    "category": 5,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": null,
    "question": "A server can handle requests with several processes or with several threads inside one process. Which consequence is typical of using threads in one process?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-002-1",
        "text": "They have separate memory by default and must send messages to share data.",
        "explanation": "This describes separate processes."
      },
      {
        "id": "sys-002-2",
        "text": "They can run only one after another, even when the computer has several cores.",
        "explanation": "The operating system can run threads on different cores, although some language runtimes limit this."
      },
      {
        "id": "sys-002-3",
        "text": "They can share data directly, but an error in one thread may bring down all of them.",
        "explanation": "Threads share the address space of the process, which gives both the benefit and the risk."
      },
      {
        "id": "sys-002-4",
        "text": "They need no synchronization because the operating system protects shared variables.",
        "explanation": "The program must coordinate access to shared data itself."
      }
    ],
    "correctOptionId": "sys-002-3",
    "explanation": "Threads in one process share heap memory and open resources. Communication is cheap, but shared data must be protected, and a serious memory error can end the entire process. Separate processes provide stronger isolation at the cost of more memory and more expensive communication.",
    "takeaway": "Threads trade isolation for easy sharing."
  },
  {
    "id": "sys-003",
    "category": 5,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      14,
      20
    ],
    "passageId": null,
    "scenario": null,
    "question": "A program adds all numbers in a very large two-dimensional array. Reading it row by row, in the order in which it is stored, is several times faster than reading it column by column. What is the best explanation?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-003-1",
        "text": "Row order exploits cache lines that contain several adjacent values.",
        "explanation": "Memory is loaded in cache lines, and sequential access uses the whole line."
      },
      {
        "id": "sys-003-2",
        "text": "Row order requires fewer additions than column order for the same array of numbers.",
        "explanation": "Both versions perform exactly the same number of additions."
      },
      {
        "id": "sys-003-3",
        "text": "Column order forces the processor to store each value on disk before it is added.",
        "explanation": "The array can be in RAM in both cases. The difference appears even without disk access."
      },
      {
        "id": "sys-003-4",
        "text": "Row order allows the compiler to skip values that do not affect the total.",
        "explanation": "Every value affects the total, so none can be skipped."
      }
    ],
    "correctOptionId": "sys-003-1",
    "explanation": "When the processor reads one value, it loads an entire cache line, often 64 bytes. With sequential access, the following values are already in the cache. With column access in a large array, each step lands in another line, and the processor waits for RAM much more often. The number of operations is identical, but the memory behavior is not.",
    "takeaway": "Two algorithms with the same number of steps can differ in speed because of memory access."
  },
  {
    "id": "sys-004",
    "category": 5,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      20,
      14
    ],
    "passageId": null,
    "scenario": null,
    "question": "Two running programs both store a value at the virtual address 0x5000, and neither overwrites the other's value. How is this possible?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-004-1",
        "text": "The programs take turns, and the memory is erased at every change of program.",
        "explanation": "The contents remain when the scheduler changes process. Only the active mapping changes."
      },
      {
        "id": "sys-004-2",
        "text": "The processor adds the two values and stores the total at the shared address.",
        "explanation": "Memory writes do not combine values from separate programs."
      },
      {
        "id": "sys-004-3",
        "text": "The second program is stopped until the first has released the entire address.",
        "explanation": "Both can run and keep their values at the same time."
      },
      {
        "id": "sys-004-4",
        "text": "Each process has its own mapping from virtual addresses to physical memory.",
        "explanation": "The same virtual address can be translated to two different physical locations."
      }
    ],
    "correctOptionId": "sys-004-4",
    "explanation": "The memory management unit translates virtual addresses by using page tables that the operating system maintains for each process. Isolation follows from the mapping: a process cannot normally even name another process's private memory. Pages can also be shared deliberately, for example for common libraries.",
    "takeaway": "Virtual addresses belong to a process, and the operating system decides where they lead."
  },
  {
    "id": "sys-005",
    "category": 5,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": "A designer buys a computer with 16 processor cores to run an old image program. The program performs its work in a single thread. A long calculation takes about as long as on the previous computer, whose individual cores were equally fast.",
    "question": "Why does the calculation not become faster?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-005-1",
        "text": "The operating system permits only one program to use a computer with 16 cores.",
        "explanation": "Many programs and threads can use the cores at the same time."
      },
      {
        "id": "sys-005-2",
        "text": "One thread can use only one core at a time.",
        "explanation": "The other cores remain available, but this program has no work to give them."
      },
      {
        "id": "sys-005-3",
        "text": "The 16 cores must share the speed of one core between them.",
        "explanation": "Each core has its own execution capacity, although some resources are shared."
      },
      {
        "id": "sys-005-4",
        "text": "The program must be moved from RAM to storage before several cores can use it.",
        "explanation": "Programs are executed from memory, and moving them to storage would not help."
      }
    ],
    "correctOptionId": "sys-005-2",
    "explanation": "More cores increase the amount of work that can happen at the same time. A calculation in one thread is a sequence of steps and occupies one core at any moment. The program must be divided into independent parts before several cores can shorten this calculation. The new computer can still run several programs at once more smoothly.",
    "takeaway": "Extra cores help only when there is parallel work for them."
  },
  {
    "id": "sys-006",
    "category": 5,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": "A service downloads 500 small files from other servers. A single thread spends 95% of its time waiting for the network. The computer has four cores, and processor usage is 4%. The remote servers allow many connections.",
    "question": "Which change would most probably shorten the total time?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-006-1",
        "text": "Limit the program to four downloads, since each one needs a complete core.",
        "explanation": "A waiting download uses almost no processor time, so the core count is not the limit."
      },
      {
        "id": "sys-006-2",
        "text": "Start many downloads concurrently, even more than the number of cores.",
        "explanation": "While one download waits, others can make progress, and the processor has spare capacity."
      },
      {
        "id": "sys-006-3",
        "text": "Buy a processor with a higher clock speed and keep one download at a time.",
        "explanation": "At most the 5% that is not waiting could improve."
      },
      {
        "id": "sys-006-4",
        "text": "Store the program in a faster cache so that the remote servers respond sooner.",
        "explanation": "A local processor cache does not affect how long remote servers need."
      }
    ],
    "correctOptionId": "sys-006-2",
    "explanation": "The work is limited by input and output, not by computation. The time spent waiting can overlap. With asynchronous operations or a pool of threads, many requests can be in progress at once, even on one core. The right number depends on the bandwidth and on the limits of the remote servers.",
    "takeaway": "For work that mostly waits, concurrency can exceed the number of cores."
  },
  {
    "id": "sys-007",
    "category": 5,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": "A program updates a settings file by opening it, emptying it and writing the new content. Once, the computer crashed in the middle of the update, and the file was left half written. The settings could no longer be read.",
    "question": "Which method makes the update more robust?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-007-1",
        "text": "Write the new content to the same file twice so that the second attempt repairs the first.",
        "explanation": "A crash during either attempt can still leave the only file damaged."
      },
      {
        "id": "sys-007-2",
        "text": "Empty the file more quickly so that the crash has less time to occur.",
        "explanation": "A shorter interval reduces the probability but keeps the dangerous state."
      },
      {
        "id": "sys-007-3",
        "text": "Give the program a higher scheduling priority during the update.",
        "explanation": "Priority affects processor time. It does not protect against a crash."
      },
      {
        "id": "sys-007-4",
        "text": "Flush a complete temporary file on the same filesystem, then rename it over the old file.",
        "explanation": "If both are on the same file system, the rename switches from the old to the new version in one step on common systems."
      }
    ],
    "correctOptionId": "sys-007-4",
    "explanation": "The original method has a moment when neither the old nor the new version is complete. By preparing the new file separately, the program keeps a valid version available the whole time. Many file systems replace a name atomically within the same file system. The flush ensures that the content has reached the storage before the name is switched.",
    "takeaway": "Prepare the new version separately, then switch to it in one step."
  },
  {
    "id": "sys-008",
    "category": 5,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": "An operating system gives each ready program a time slice before it switches to the next one. The developers consider reducing the slice from 20 milliseconds to 0.1 milliseconds so that programs react faster. One switch costs about 0.02 milliseconds.",
    "question": "What is the main disadvantage of the change?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-008-1",
        "text": "A much larger share of processor time would be spent on switching.",
        "explanation": "The cost rises from about 0.1% to about 17% of the time."
      },
      {
        "id": "sys-008-2",
        "text": "Programs would no longer be able to run until they have finished their work.",
        "explanation": "They already share the processor in slices, and all of them can still finish."
      },
      {
        "id": "sys-008-3",
        "text": "The computer would need one additional processor core for each program.",
        "explanation": "Time slicing exists precisely so that several programs can share a core."
      },
      {
        "id": "sys-008-4",
        "text": "Interactive programs would always wait longer before getting their first turn.",
        "explanation": "With shorter slices, the turn normally comes around sooner."
      }
    ],
    "correctOptionId": "sys-008-1",
    "explanation": "With 20 ms slices, the overhead is 0.02 / 20.02, or about 0.1%. With 0.1 ms slices, it is 0.02 / 0.12, or about 17%. In addition, the caches are used less effectively after frequent switches. Very long slices have the opposite problem: programs wait longer for their turn.",
    "takeaway": "The time slice balances quick reactions against the cost of switching."
  },
  {
    "id": "sys-009",
    "category": 5,
    "difficulty": "expert",
    "format": "code",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": null,
    "question": "Two threads run this pseudocode at the same time. Both locks are free at the beginning. Which outcome is possible, and which change prevents it?",
    "code": "thread 1:                  thread 2:\n    lock(accountA)             lock(accountB)\n    lock(accountB)             lock(accountA)\n    transfer()                 transfer()\n    unlock(accountB)           unlock(accountA)\n    unlock(accountA)           unlock(accountB)",
    "language": "pseudocode",
    "data": null,
    "options": [
      {
        "id": "sys-009-1",
        "text": "Both can transfer at once. Adding a third lock after each transfer prevents this.",
        "explanation": "Each transfer requires both locks, so the transfers cannot overlap."
      },
      {
        "id": "sys-009-2",
        "text": "Both can wait forever. Releasing the locks in a different order prevents this.",
        "explanation": "The threads are stuck before they reach the release, so its order does not matter."
      },
      {
        "id": "sys-009-3",
        "text": "Deadlock is possible. Use one lock order in both threads.",
        "explanation": "With a common order, no circular waiting between the two threads can arise."
      },
      {
        "id": "sys-009-4",
        "text": "One can read an old balance. Running both threads on the same core prevents this.",
        "explanation": "The locks already protect the balances, and a deadlock is also possible on a single core."
      }
    ],
    "correctOptionId": "sys-009-3",
    "explanation": "Suppose thread 1 takes A and thread 2 takes B before either of them continues. Thread 1 now waits for B, and thread 2 waits for A. Neither can release what the other needs, which is a deadlock. If both always take A before B, the second thread waits at the first lock without holding anything that the first thread needs.",
    "takeaway": "Acquire several locks in one agreed order to prevent circular waiting."
  },
  {
    "id": "sys-010",
    "category": 5,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      14,
      20
    ],
    "passageId": null,
    "scenario": "A server program starts with 300 MB of memory. Each day its usage grows by about 200 MB, even though the number of users is constant. After a restart it is back at 300 MB, and the growth begins again.",
    "question": "Which explanation fits the pattern best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-010-1",
        "text": "The computer has a damaged disk that makes programs larger each day.",
        "explanation": "A damaged disk does not cause steady growth in the memory of one program."
      },
      {
        "id": "sys-010-2",
        "text": "The processor is too slow to finish the requests from the users.",
        "explanation": "The load is constant, and nothing in the description points to a growing queue."
      },
      {
        "id": "sys-010-3",
        "text": "The program was compiled for a computer with less memory.",
        "explanation": "This would not explain why usage starts low and then grows every day."
      },
      {
        "id": "sys-010-4",
        "text": "The program keeps references to data that it no longer needs.",
        "explanation": "Memory that is never released accumulates until the process ends, which explains the effect of a restart."
      }
    ],
    "correctOptionId": "sys-010-4",
    "explanation": "Constant load with steadily growing memory is the typical sign of a memory leak. Common causes are caches without a limit and lists to which items are added but never removed. This can also happen in languages with garbage collection, because the collector keeps everything that is still referenced. A memory profile taken at two points in time shows what is growing.",
    "takeaway": "Steady growth under constant load suggests a memory leak. A restart only hides it."
  },
  {
    "id": "sys-011",
    "category": 5,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      20,
      14
    ],
    "passageId": null,
    "scenario": "A computer responds slowly while a photo archive is being indexed. The system monitor shows 9% processor usage, 45% memory usage and an active disk whose request queue is constantly long.",
    "question": "Which resource is most likely the bottleneck?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-011-1",
        "text": "The processor",
        "explanation": "At 9% usage, the processor has plenty of time available."
      },
      {
        "id": "sys-011-2",
        "text": "The memory",
        "explanation": "More than half of the memory is free, so memory pressure is unlikely."
      },
      {
        "id": "sys-011-3",
        "text": "The storage device",
        "explanation": "Requests are waiting for the disk, while processor and memory have spare capacity."
      },
      {
        "id": "sys-011-4",
        "text": "The network adapter",
        "explanation": "The archive is local, and no network activity is mentioned."
      }
    ],
    "correctOptionId": "sys-011-3",
    "explanation": "A bottleneck is the resource that limits the total speed. A low processor load does not mean that everything is fine. It can mean that the programs are waiting for something else. Here, the long queue at the disk points to storage. A faster processor would mainly wait more quickly.",
    "takeaway": "Look for the queue. A calm processor may be waiting for a slower resource."
  },
  {
    "id": "sys-012",
    "category": 5,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": null,
    "question": "The parallel part is divided perfectly between the cores. Which statement about continuing to add cores is correct?",
    "code": null,
    "language": null,
    "data": "Cores | Serial part (s) | Parallel part (s) | Total (s)\n1     | 20              | 80                | 100\n2     | 20              | 40                | 60\n4     | 20              | 20                | 40",
    "options": [
      {
        "id": "sys-012-1",
        "text": "The total time is halved every time the number of cores is doubled.",
        "explanation": "From two to four cores, the total falls from 60 to 40 seconds, which is not half."
      },
      {
        "id": "sys-012-2",
        "text": "The total time approaches 20 seconds but cannot go below it.",
        "explanation": "The serial part always takes 20 seconds, however short the parallel part becomes."
      },
      {
        "id": "sys-012-3",
        "text": "The total time reaches 10 seconds when eight cores are used.",
        "explanation": "Eight cores give 20 + 80 / 8 = 30 seconds."
      },
      {
        "id": "sys-012-4",
        "text": "The total time stops improving as soon as four cores are used.",
        "explanation": "Eight cores would still reduce it from 40 to 30 seconds."
      }
    ],
    "correctOptionId": "sys-012-2",
    "explanation": "The table illustrates Amdahl's law. The total is 20 + 80 / n seconds. As n grows, the second term approaches zero, but the first remains. The greatest possible speedup is therefore 100 / 20 = 5, no matter how many cores are used. In real programs, coordination adds further costs.",
    "takeaway": "The part that cannot run in parallel sets the limit for the speedup."
  },
  {
    "id": "sys-013",
    "category": 5,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      20
    ],
    "passageId": null,
    "scenario": null,
    "question": "One core uses round-robin scheduling with a time slice of 2 ms. The processes start in the order P1, P2, P3, and switching takes no time. When does each process finish?",
    "code": null,
    "language": null,
    "data": "Process | Arrives (ms) | CPU time needed (ms)\nP1      | 0            | 5\nP2      | 0            | 3\nP3      | 0            | 1",
    "options": [
      {
        "id": "sys-013-1",
        "text": "P1 at 9 ms, P2 at 8 ms, P3 at 5 ms",
        "explanation": "The sequence is P1, P2, P3, P1, P2, P1 with the slices 2, 2, 1, 2, 1, 1."
      },
      {
        "id": "sys-013-2",
        "text": "P1 at 5 ms, P2 at 8 ms, P3 at 9 ms",
        "explanation": "These are the times when each process runs to completion in the starting order."
      },
      {
        "id": "sys-013-3",
        "text": "P1 at 9 ms, P2 at 4 ms, P3 at 1 ms",
        "explanation": "These are the times when the shortest process is always completed first."
      },
      {
        "id": "sys-013-4",
        "text": "P1 at 9 ms, P2 at 7 ms, P3 at 5 ms",
        "explanation": "P2 has 1 ms left and must first wait until P1's second slice ends at 7 ms."
      }
    ],
    "correctOptionId": "sys-013-1",
    "explanation": "From 0 to 2, P1 runs, and 3 ms remain. From 2 to 4, P2 runs, and 1 ms remains. From 4 to 5, P3 runs and finishes. From 5 to 7, P1 runs, and 1 ms remains. From 7 to 8, P2 finishes. From 8 to 9, P1 finishes. Short processes get a reasonable response without the scheduler knowing how long they are.",
    "takeaway": "Round robin shares time in turns, so short tasks need not wait for long ones to finish."
  },
  {
    "id": "sys-014",
    "category": 5,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      14,
      20
    ],
    "passageId": "p5",
    "scenario": null,
    "question": "Why did the measurements disappear although the program had written them to a file?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-014-1",
        "text": "The operating system still held them in memory when the power failed.",
        "explanation": "Success was reported before the data had been transferred to the storage device."
      },
      {
        "id": "sys-014-2",
        "text": "The program had crashed and removed the data that it had already written.",
        "explanation": "The passage says that a normal program crash does not harm data already received by the system."
      },
      {
        "id": "sys-014-3",
        "text": "The storage device had too little free space for measurements from several days.",
        "explanation": "The passage mentions no lack of space."
      },
      {
        "id": "sys-014-4",
        "text": "The machine produced measurements that were too large for the file format.",
        "explanation": "The passage discusses the number of measurements per second, not their size."
      }
    ],
    "correctOptionId": "sys-014-1",
    "explanation": "The passage describes write buffering. The operating system combines writes in memory because this is much faster. For a power failure, the decisive question is not whether the program has called a write function but whether the data has reached persistent storage.",
    "takeaway": "A successful write call and data on persistent storage are not the same thing."
  },
  {
    "id": "sys-015",
    "category": 5,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      14,
      20
    ],
    "passageId": "p5",
    "scenario": null,
    "question": "The laboratory wants to start a flush every 100 milliseconds instead of every 500. Each flush takes about 11 milliseconds regardless of group size. What do the numbers suggest?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sys-015-1",
        "text": "It is impossible, because the program can handle only 90 measurements per second.",
        "explanation": "That limit applied when every measurement had its own flush, not to groups."
      },
      {
        "id": "sys-015-2",
        "text": "Feasible on these figures. Ten flushes take about 110 ms per second.",
        "explanation": "The machine's 400 measurements per second can still be written in ten groups."
      },
      {
        "id": "sys-015-3",
        "text": "It is feasible only if the message \"Saved\" is shown before each flush has finished.",
        "explanation": "This would restore the original fault of confirming data that may still be lost."
      },
      {
        "id": "sys-015-4",
        "text": "It is unnecessary, because the battery backup prevents all losses of measurements.",
        "explanation": "According to the passage, the battery does not help if the operating system stops responding."
      }
    ],
    "correctOptionId": "sys-015-2",
    "explanation": "A rate of 90 flushes per second corresponds to about 11 ms per flush. With groups of 100 ms there are ten flushes per second, which take around 110 ms in total. Each group contains about 40 measurements. The interval can thus be reduced, but the cost of flushing rises: at 11 ms intervals, the program would do almost nothing else. For a strict loss bound, also allow for the flush time and scheduling delays.",
    "takeaway": "Grouping spreads a fixed cost over many items, and the group size sets the possible loss."
  },
  {
    "id": "net-001",
    "category": 6,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": null,
    "question": "Two computers in the same local network communicate with each other. Later, one of them contacts a server in another network. Which device forwards the traffic between the two networks?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-001-1",
        "text": "A switch",
        "explanation": "It typically forwards frames between devices inside one local network by using MAC addresses."
      },
      {
        "id": "net-001-2",
        "text": "A DNS server",
        "explanation": "It translates names into addresses but does not forward the traffic."
      },
      {
        "id": "net-001-3",
        "text": "A router",
        "explanation": "It uses IP addresses to forward packets from one network to another."
      },
      {
        "id": "net-001-4",
        "text": "A wireless access point",
        "explanation": "It connects wireless devices to the local network. Forwarding between networks is the router's task."
      }
    ],
    "correctOptionId": "net-001-3",
    "explanation": "A switch connects devices within a local network and learns which MAC address is found behind each port. A router connects different networks and selects the next hop from the destination IP address. Home devices often combine a router, a switch and an access point in one box, which is why the terms are easily confused.",
    "takeaway": "Switches connect devices within a network. Routers connect networks."
  },
  {
    "id": "net-002",
    "category": 6,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": null,
    "question": "Why do many live voice applications use UDP even though TCP can deliver lost data again?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-002-1",
        "text": "UDP guarantees that packets arrive in the correct order with less delay than TCP.",
        "explanation": "UDP guarantees neither delivery nor order."
      },
      {
        "id": "net-002-2",
        "text": "UDP increases the bandwidth of the connection by removing the need for IP addresses.",
        "explanation": "UDP is carried by IP and uses the same addresses and the same bandwidth."
      },
      {
        "id": "net-002-3",
        "text": "TCP cannot carry audio because its packets are restricted to readable text.",
        "explanation": "TCP carries any bytes, including audio."
      },
      {
        "id": "net-002-4",
        "text": "Audio that arrives late has little value, and waiting for it would delay newer audio.",
        "explanation": "TCP delivers data in order, so one missing segment holds back what comes after it."
      }
    ],
    "correctOptionId": "net-002-4",
    "explanation": "In a conversation, a packet that arrives after half a second is useless. An application on UDP can skip it, hide the gap and continue. TCP would send it again and hold back the following data, which creates a pause. For files, the opposite is true: all data is needed, and a short delay is acceptable.",
    "takeaway": "Choose the protocol by asking whether late data is still useful."
  },
  {
    "id": "net-003",
    "category": 6,
    "difficulty": "expert",
    "format": "concept",
    "relatedLessons": [
      28
    ],
    "passageId": null,
    "scenario": null,
    "question": "A database stores every value on N = 5 replicas. A write is confirmed after W replicas have stored it, and a read asks R replicas and uses the newest version. Which combination ensures that every read overlaps with the latest confirmed write?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-003-1",
        "text": "W = 2 and R = 3",
        "explanation": "The sum is exactly 5, so the write and the read may use completely different replicas."
      },
      {
        "id": "net-003-2",
        "text": "W = 1 and R = 4",
        "explanation": "The sum is 5, and the read can miss the only replica that has the new value."
      },
      {
        "id": "net-003-3",
        "text": "W = 3 and R = 3",
        "explanation": "The sum is 6, which exceeds 5, so the two groups share at least one replica."
      },
      {
        "id": "net-003-4",
        "text": "W = 2 and R = 2",
        "explanation": "The sum is 4, so there may be no overlap at all."
      }
    ],
    "correctOptionId": "net-003-3",
    "explanation": "The rule is W + R > N. With three written and three read replicas out of five, at least one must belong to both groups. Lower values give faster operations and tolerate more failures but permit stale reads. In real systems, concurrent writes, failed writes and version handling must also be considered.",
    "takeaway": "Quorums overlap when W + R is greater than N."
  },
  {
    "id": "net-004",
    "category": 6,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      28,
      17
    ],
    "passageId": null,
    "scenario": "Three web servers stand behind a load balancer. One server still answers network requests, but its application has lost the database connection and returns an error on every page. The load balancer checks only whether the server accepts a connection.",
    "question": "Which improvement would keep visitors away from the faulty server?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-004-1",
        "text": "A health check that requests a page and verifies a successful response.",
        "explanation": "It tests whether the application works and not only whether the computer is reachable."
      },
      {
        "id": "net-004-2",
        "text": "A faster network cable between the load balancer and the three servers.",
        "explanation": "Speed does not change the fact that the server returns errors."
      },
      {
        "id": "net-004-3",
        "text": "A rule that sends all visitors to the server with the longest running time.",
        "explanation": "Running time says nothing about whether the application works."
      },
      {
        "id": "net-004-4",
        "text": "A larger number of connections allowed on each of the servers.",
        "explanation": "The faulty server would then receive even more visitors."
      }
    ],
    "correctOptionId": "net-004-1",
    "explanation": "The current check answers the question \"is the computer there?\", but visitors need an answer to \"does the service work?\". A health check at application level detects the error, and the load balancer removes the server until it recovers. The check should not be too strict: if all servers fail it because of one shared database, the load balancer could remove them all.",
    "takeaway": "A health check should test what the users actually depend on."
  },
  {
    "id": "net-005",
    "category": 6,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": "A company replaces its 100 Mbit/s connection with 1,000 Mbit/s. An internal web application on another continent remains slow. It makes 40 small requests, one after another, and each round trip takes 180 milliseconds.",
    "question": "What explains why the upgrade makes little difference?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-005-1",
        "text": "The new connection is too fast, so the application discards most of the responses.",
        "explanation": "Higher bandwidth does not cause responses to be discarded."
      },
      {
        "id": "net-005-2",
        "text": "The requests are encrypted, and encryption always limits a connection to 100 Mbit/s.",
        "explanation": "Encryption has no such fixed limit."
      },
      {
        "id": "net-005-3",
        "text": "The application is distant, so its responses use an older version of the IP protocol.",
        "explanation": "Distance does not determine the IP version."
      },
      {
        "id": "net-005-4",
        "text": "Latency dominates. Forty sequential round trips alone take 7.2 seconds.",
        "explanation": "More bandwidth does not shorten the time for a round trip, and the requests are small."
      }
    ],
    "correctOptionId": "net-005-4",
    "explanation": "Bandwidth describes how much data can be transferred per second. Latency describes how long the journey takes. The calculation 40 × 0.18 s = 7.2 s shows where the time goes. Improvements would be fewer requests, parallel requests or a server closer to the users.",
    "takeaway": "Bandwidth moves more data at once. It does not make each round trip shorter."
  },
  {
    "id": "net-006",
    "category": 6,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      28,
      17
    ],
    "passageId": null,
    "scenario": "A payment service slows down during a short disturbance. All 20,000 mobile apps repeat their requests immediately after each failure. The service recovers briefly but is then overloaded again, and the pattern continues for an hour.",
    "question": "Which change in the apps addresses this pattern best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-006-1",
        "text": "Wait exactly ten seconds after each failure and then repeat the request once more.",
        "explanation": "Apps that failed together would also return together in new waves."
      },
      {
        "id": "net-006-2",
        "text": "Use increasing delays with random variation and a retry limit.",
        "explanation": "The load decreases, and the attempts are spread out instead of arriving together."
      },
      {
        "id": "net-006-3",
        "text": "Send two requests at once so that at least one of them is likely to succeed.",
        "explanation": "This doubles the load on a service that is already overloaded."
      },
      {
        "id": "net-006-4",
        "text": "Remove the time limit so that every request waits until the service has recovered.",
        "explanation": "Many open requests would continue to use resources on both sides."
      }
    ],
    "correctOptionId": "net-006-2",
    "explanation": "The first disturbance ended, but the synchronized retries keep the overload going. Exponential backoff lowers the rate, and random variation, known as jitter, spreads the clients. A limit prevents endless attempts. For payments, retries also require an idempotency key, so that a repeated request does not charge the customer twice.",
    "takeaway": "Retries need backoff, jitter and a limit, or they can become the problem."
  },
  {
    "id": "net-007",
    "category": 6,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      28,
      18
    ],
    "passageId": null,
    "scenario": "An order database has a primary in one region and an asynchronous replica in another. The replica is usually about eight seconds behind. The primary region fails completely, and the company immediately makes the replica the new primary.",
    "question": "Which consequence must the company be prepared for?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-007-1",
        "text": "All orders from the current day are missing until the old region returns.",
        "explanation": "Only changes that had not yet been replicated are affected, normally a few seconds."
      },
      {
        "id": "net-007-2",
        "text": "Orders confirmed during the last seconds before the failure may be missing.",
        "explanation": "They were confirmed by the old primary before they had reached the replica."
      },
      {
        "id": "net-007-3",
        "text": "No orders are missing, because confirmed orders are always stored in both regions.",
        "explanation": "That would require synchronous replication, where the confirmation waits for the replica."
      },
      {
        "id": "net-007-4",
        "text": "The replica refuses new orders permanently, because replicas can only be read.",
        "explanation": "A replica can be promoted to primary, which is what the scenario describes."
      }
    ],
    "correctOptionId": "net-007-2",
    "explanation": "With asynchronous replication, the primary confirms a write without waiting for the replica. This gives short response times but creates a window for data loss equal to the lag. Synchronous replication can close the window, but each write then waits for the distance between the regions. The company should decide in advance how much loss is acceptable.",
    "takeaway": "With asynchronous replication, the lag is the data you may lose in a failover."
  },
  {
    "id": "net-008",
    "category": 6,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": "A computer cannot open https://library.example. The browser says that the server name could not be found. A test connection directly to the library server's IP address works from the same computer.",
    "question": "Which part should be investigated first?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-008-1",
        "text": "The library server's power supply",
        "explanation": "The server responds through its IP address, so it is running."
      },
      {
        "id": "net-008-2",
        "text": "The computer's network cable",
        "explanation": "The successful connection to the IP address shows that the cable works."
      },
      {
        "id": "net-008-3",
        "text": "The size of the web page",
        "explanation": "The browser has not begun to download the page."
      },
      {
        "id": "net-008-4",
        "text": "The DNS settings",
        "explanation": "The network path works, but the name is not being translated into an address."
      }
    ],
    "correctOptionId": "net-008-4",
    "explanation": "Opening a page by name first requires a DNS lookup and then a connection to the resulting address. The second part works. The error message and the successful test together point to name resolution, for example an incorrect DNS server or a missing record. Opening the page by IP address may still show a certificate warning, since the certificate belongs to the name.",
    "takeaway": "If the address works but the name does not, look at DNS."
  },
  {
    "id": "net-009",
    "category": 6,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": "A new office computer has the address 10.0.4.25 with the mask 255.255.255.0. It can reach the printer at 10.0.4.60 but no address outside its own network. Other computers in the office work normally. The router has the address 10.0.4.1, and the new computer's gateway is set to 10.0.40.1.",
    "question": "What causes the problem?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-009-1",
        "text": "The default gateway is wrong, so traffic to other networks has no usable next hop.",
        "explanation": "The configured gateway is not even in the computer's own subnet."
      },
      {
        "id": "net-009-2",
        "text": "The subnet mask is wrong, so the computer cannot reach the printer or the router.",
        "explanation": "The printer works, and the mask places both the printer and the router in the same subnet."
      },
      {
        "id": "net-009-3",
        "text": "The printer uses all of the available bandwidth in the office's local network.",
        "explanation": "Other computers work normally, so there is no general lack of capacity."
      },
      {
        "id": "net-009-4",
        "text": "The computer needs a public IP address before it can contact other networks.",
        "explanation": "Private addresses are common, and the router normally translates them."
      }
    ],
    "correctOptionId": "net-009-1",
    "explanation": "Traffic within 10.0.4.0/24 is delivered directly, which explains why the printer works. Traffic to other networks must be sent to the default gateway. The address 10.0.40.1 looks similar to the correct 10.0.4.1 but belongs to another subnet. Changing the gateway to 10.0.4.1 solves the problem.",
    "takeaway": "Local access without external access often points to the default gateway."
  },
  {
    "id": "net-010",
    "category": 6,
    "difficulty": "expert",
    "format": "troubleshooting",
    "relatedLessons": [
      14,
      28
    ],
    "passageId": null,
    "scenario": "After an online store added a second web server behind its load balancer, customers are sometimes signed out when they move to another page. The problem never occurs when either server is used alone. Each server keeps its sessions in its own memory.",
    "question": "Which solution removes the cause and also lets the store replace servers freely?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-010-1",
        "text": "Send each customer to the same server for as long as the session lasts.",
        "explanation": "This hides the symptom, but the sessions disappear when that server is replaced."
      },
      {
        "id": "net-010-2",
        "text": "Increase the memory of both servers so that they can store more sessions.",
        "explanation": "The sessions are not missing because of a lack of space. They are on the other server."
      },
      {
        "id": "net-010-3",
        "text": "Store the sessions in a shared data store that both servers can read.",
        "explanation": "Any server can then handle any request, and a restart does not remove the sessions."
      },
      {
        "id": "net-010-4",
        "text": "Extend the lifetime of the session cookie so that customers stay signed in.",
        "explanation": "The cookie still refers to a session that the other server does not know."
      }
    ],
    "correctOptionId": "net-010-3",
    "explanation": "The load balancer distributes requests between the servers. When a request reaches the server without the session, the customer appears to be signed out. Sticky sessions reduce the problem but tie the customer to one machine. A shared store makes the web servers stateless in this respect. The store then becomes a critical component and needs its own redundancy.",
    "takeaway": "Move session state out of individual servers before scaling horizontally."
  },
  {
    "id": "net-011",
    "category": 6,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which device belongs to the same subnet as computer A?",
    "code": null,
    "language": null,
    "data": "Device     | IP address     | Prefix length\nComputer A | 192.168.10.20  | /26\nComputer B | 192.168.10.50  | /26\nComputer C | 192.168.10.70  | /26\nComputer D | 192.168.10.130 | /26",
    "options": [
      {
        "id": "net-011-1",
        "text": "Computer C",
        "explanation": "70 belongs to the next block, from 64 to 127."
      },
      {
        "id": "net-011-2",
        "text": "Computer D",
        "explanation": "130 belongs to the third block, from 128 to 191."
      },
      {
        "id": "net-011-3",
        "text": "All three",
        "explanation": "They would share one subnet with the prefix length /24, but not with /26."
      },
      {
        "id": "net-011-4",
        "text": "Computer B",
        "explanation": "Both addresses are in the block from 192.168.10.0 to 192.168.10.63."
      }
    ],
    "correctOptionId": "net-011-4",
    "explanation": "An IPv4 address has 32 bits. With /26, 6 bits remain for hosts, which gives 2⁶ = 64 addresses in each block. The blocks in the last number begin at 0, 64, 128 and 192. Computer A at 20 and computer B at 50 are in the first block. Traffic from A to C or D must pass through a router.",
    "takeaway": "The prefix length sets the block size: /26 gives blocks of 64 addresses."
  },
  {
    "id": "net-012",
    "category": 6,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": null,
    "question": "The table uses decimal units. Which conclusion is correct?",
    "code": null,
    "language": null,
    "data": "File size     | 600 MB (megabytes)\nConnection    | 80 Mbit/s (megabits per second)\nMeasured time | 75 s",
    "options": [
      {
        "id": "net-012-1",
        "text": "The transfer was ten times too slow, since 600 / 80 gives 7.5 seconds.",
        "explanation": "This treats megabytes and megabits as the same unit."
      },
      {
        "id": "net-012-2",
        "text": "The transfer used the full capacity, since 75 seconds is the shortest possible time.",
        "explanation": "At full capacity, it would have taken 60 seconds."
      },
      {
        "id": "net-012-3",
        "text": "The transfer used 80% of the capacity, since the shortest possible time is 60 seconds.",
        "explanation": "600 × 8 = 4,800 Mbit, which takes 60 s at 80 Mbit/s, and 60 / 75 = 0.8."
      },
      {
        "id": "net-012-4",
        "text": "The transfer used 64 Mbit/s for its file and lost the other 16 Mbit/s as damaged data.",
        "explanation": "The average is 64 Mbit/s, but the table does not show that data was damaged."
      }
    ],
    "correctOptionId": "net-012-3",
    "explanation": "One byte is 8 bits. The file is therefore 4,800 megabits, and the average speed was 4,800 / 75 = 64 Mbit/s. That is 80% of 80 Mbit/s. The difference may come from protocol overhead, other traffic or the server's speed. The table alone cannot show which.",
    "takeaway": "File sizes are given in bytes and network speeds in bits, so multiply by 8."
  },
  {
    "id": "net-013",
    "category": 6,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      19
    ],
    "passageId": null,
    "scenario": null,
    "question": "The table shows a path measurement with 200 test packets to each hop. How should the loss at hop 3 be interpreted?",
    "code": null,
    "language": null,
    "data": "Hop | Address             | Loss | Average time (ms)\n1   | 10.0.0.1            | 0%   | 1\n2   | 203.0.113.9         | 0%   | 8\n3   | 203.0.113.40        | 60%  | 11\n4   | 198.51.100.7        | 0%   | 19\n5   | 192.0.2.80 (server) | 0%   | 22",
    "options": [
      {
        "id": "net-013-1",
        "text": "Hop 3 discards 60% of all traffic, so the server receives 40% of the packets.",
        "explanation": "The server would then also show considerable loss, but it shows none."
      },
      {
        "id": "net-013-2",
        "text": "Hop 3 probably limits its own replies, since later hops show no loss.",
        "explanation": "Packets to hops 4 and 5 pass through the path without being lost."
      },
      {
        "id": "net-013-3",
        "text": "Hop 3 is disconnected, so the packets take a path that avoids the server.",
        "explanation": "The hop replies to some packets, and the server replies to all of them."
      },
      {
        "id": "net-013-4",
        "text": "Hop 3 is overloaded and adds most of the delay on the path to the server.",
        "explanation": "The time rises by only 3 ms at hop 3, from 8 to 11 ms."
      }
    ],
    "correctOptionId": "net-013-2",
    "explanation": "Routers often give low priority to answering test packets, while they forward ordinary traffic at full speed. Loss that begins at one hop and continues to the end suggests a real problem. Loss at only one hop in the middle usually reflects how that router answers. The end-to-end result matters most to the user.",
    "takeaway": "Judge a path by loss that continues to the destination, not by one silent hop."
  },
  {
    "id": "net-014",
    "category": 6,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      19
    ],
    "passageId": "p6",
    "scenario": null,
    "question": "Why did the first measurement fail to reveal the problem?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-014-1",
        "text": "It was carried out while the connection was idle, so no long queue existed.",
        "explanation": "The delay appeared only when an upload filled the router's queue."
      },
      {
        "id": "net-014-2",
        "text": "It measured downloads, while video meetings use only the upload direction.",
        "explanation": "The provider measured both directions, and meetings use both."
      },
      {
        "id": "net-014-3",
        "text": "It used a server that was too far away from the studio to give a correct value.",
        "explanation": "The passage describes the server as nearby, with a round trip of 14 milliseconds."
      },
      {
        "id": "net-014-4",
        "text": "It counted lost packets, while the actual problem was damaged packets.",
        "explanation": "The passage describes waiting in a queue, not damaged packets."
      }
    ],
    "correctOptionId": "net-014-1",
    "explanation": "The technician's closing remark gives the answer: the test measured the empty connection, while users experienced the busy one. Capacity and idle latency were both good. The delay under load was the relevant quantity, and it was 900 milliseconds.",
    "takeaway": "Measure a system under the conditions in which people actually use it."
  },
  {
    "id": "net-015",
    "category": 6,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      19
    ],
    "passageId": "p6",
    "scenario": null,
    "question": "Another office has the same symptoms and plans to double its bandwidth without changing the router. Which prediction agrees best with the passage?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "net-015-1",
        "text": "Uploads will finish sooner, but meetings may still suffer while they are running.",
        "explanation": "A transfer tries to use all available capacity and can fill the long queue again."
      },
      {
        "id": "net-015-2",
        "text": "Meetings will become stable, because doubled bandwidth always halves the queue length.",
        "explanation": "The queue depends on how fast senders fill it, and a transfer adapts to the new capacity."
      },
      {
        "id": "net-015-3",
        "text": "Uploads will take equally long, because the queue decides how fast a file is sent.",
        "explanation": "The passage says that a faster connection would shorten the uploads."
      },
      {
        "id": "net-015-4",
        "text": "Meetings will lose more packets, because faster connections require longer cables.",
        "explanation": "The passage says nothing of this kind, and cable length does not follow from bandwidth."
      }
    ],
    "correctOptionId": "net-015-1",
    "explanation": "The passage separates two goals. More bandwidth raises the throughput, but the reason for the delay is a long, unmanaged queue at the narrowest point. Queue management treats the cause and costs only about 6% of the upload speed. A faster queue empties more quickly, so the delay could decrease somewhat, but it is not controlled.",
    "takeaway": "More capacity does not replace good management of the queue."
  },
  {
    "id": "sec-001",
    "category": 7,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      21
    ],
    "passageId": null,
    "scenario": null,
    "question": "An attacker changes the account number on several invoices in a company's system. Nobody outside the company can read the invoices, and the system remains available. Which security objective has been violated most directly?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-001-1",
        "text": "Confidentiality",
        "explanation": "This objective concerns unauthorized reading. The scenario says that nobody outside could read the invoices."
      },
      {
        "id": "sec-001-2",
        "text": "Integrity",
        "explanation": "Information was changed without authorization and can no longer be trusted."
      },
      {
        "id": "sec-001-3",
        "text": "Availability",
        "explanation": "The system and the information are still accessible to those who need them."
      },
      {
        "id": "sec-001-4",
        "text": "Scalability",
        "explanation": "This describes how a system handles growth and is not one of the three classic security objectives."
      }
    ],
    "correctOptionId": "sec-001-2",
    "explanation": "Confidentiality protects against unauthorized reading, integrity against unauthorized changes, and availability against interruptions. An incident can violate several of them, but here the decisive event is the change. Logs, approval steps and comparisons with a trusted copy can help detect and correct it.",
    "takeaway": "Ask whether the information was read, changed or made unavailable."
  },
  {
    "id": "sec-002",
    "category": 7,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      23,
      24
    ],
    "passageId": null,
    "scenario": null,
    "question": "Why should passwords be stored with a slow, salted password hashing function instead of being encrypted with a key?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-002-1",
        "text": "Encryption cannot handle passwords that contain numbers and special characters.",
        "explanation": "Encryption can process any data, including all characters."
      },
      {
        "id": "sec-002-2",
        "text": "Hashing makes weak passwords strong enough to resist every guessing attempt.",
        "explanation": "A weak password remains guessable. Slow hashing only raises the cost of each guess."
      },
      {
        "id": "sec-002-3",
        "text": "The system only needs to verify a password and never has to recover the original.",
        "explanation": "Hashing removes the ability to decrypt, while the salt and the slowness make guessing harder."
      },
      {
        "id": "sec-002-4",
        "text": "Encryption always produces the same output for two users with equal passwords.",
        "explanation": "Modern encryption uses unique values that make the outputs differ. The central problem is that a key can reverse it."
      }
    ],
    "correctOptionId": "sec-002-3",
    "explanation": "Whoever obtains both the encrypted passwords and the key can recover all of them. A password hash is designed to be one-way. A unique salt ensures that equal passwords give different hashes and prevents work from being reused between accounts. A slow function such as Argon2id limits the number of guesses that can be made per second.",
    "takeaway": "Passwords should be verifiable, not recoverable."
  },
  {
    "id": "sec-003",
    "category": 7,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      21
    ],
    "passageId": null,
    "scenario": null,
    "question": "A company discovers that an old server lacks an important security update. Which statement uses the terms vulnerability, threat and risk correctly?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-003-1",
        "text": "The missing update is a threat, while the server is the risk to the company.",
        "explanation": "The missing update is a weakness. The server is an asset that has value."
      },
      {
        "id": "sec-003-2",
        "text": "The missing update is a risk, while a vulnerability is the attack that uses it.",
        "explanation": "An attack uses a vulnerability. It is not the vulnerability itself."
      },
      {
        "id": "sec-003-3",
        "text": "The missing update is an asset, while the threat is the cost of installing it.",
        "explanation": "An asset is something of value to protect, and the cost of an update is not a threat."
      },
      {
        "id": "sec-003-4",
        "text": "The patch gap is a vulnerability. Risk reflects likelihood and impact.",
        "explanation": "A weakness becomes a significant risk when it can plausibly be used and would cause harm."
      }
    ],
    "correctOptionId": "sec-003-4",
    "explanation": "An asset has value. A threat is a possible cause of harm, such as a criminal or a fire. A vulnerability is a weakness that a threat can use. Risk combines how likely the event is with how serious the consequences would be. The same missing update can therefore mean a high risk on an exposed server and a low risk on an isolated one.",
    "takeaway": "Vulnerability is the weakness. Risk is what that weakness could mean in context."
  },
  {
    "id": "sec-004",
    "category": 7,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      25
    ],
    "passageId": null,
    "scenario": null,
    "question": "A stateful firewall blocks all incoming connections by default. An employee opens an external website, and the web server's response is allowed through. Why does this work without a rule that opens the network to all web servers?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-004-1",
        "text": "The firewall allows all traffic that comes from a server with a valid certificate.",
        "explanation": "An ordinary stateful firewall decides from addresses, ports and connection state, not from this property."
      },
      {
        "id": "sec-004-2",
        "text": "The response avoids the firewall because web traffic uses a separate network cable.",
        "explanation": "The response follows the network path and passes through the firewall."
      },
      {
        "id": "sec-004-3",
        "text": "The firewall recognizes the response as part of a connection started from the inside.",
        "explanation": "It stores information about active connections and permits the matching return traffic."
      },
      {
        "id": "sec-004-4",
        "text": "The firewall asks the employee to approve every packet that the server sends.",
        "explanation": "The approval happens automatically according to the connection table."
      }
    ],
    "correctOptionId": "sec-004-3",
    "explanation": "A stateful firewall keeps a table with addresses, ports and the state of each connection. Return traffic that matches an entry is accepted, while an unexpected packet from the same server is blocked. This makes it possible to combine \"allow outgoing\" with \"deny unsolicited incoming\" in a simple set of rules.",
    "takeaway": "Stateful inspection permits expected replies without opening the network to everyone."
  },
  {
    "id": "sec-005",
    "category": 7,
    "difficulty": "expert",
    "format": "concept",
    "relatedLessons": [
      24
    ],
    "passageId": null,
    "scenario": null,
    "question": "Many secure protocols use asymmetric cryptography when a connection begins and symmetric encryption for the data that follows. Which reasoning best explains the combination?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-005-1",
        "text": "Public-key methods establish keys. Symmetric encryption handles bulk data.",
        "explanation": "Each method is used for the part that suits it best."
      },
      {
        "id": "sec-005-2",
        "text": "The first protects data from being read, and the second is used only to compress the data.",
        "explanation": "Symmetric encryption protects the data. It is not a form of compression."
      },
      {
        "id": "sec-005-3",
        "text": "The first is needed because symmetric keys cannot be used more than once for security reasons.",
        "explanation": "A session key can normally protect many records when unique values are used correctly."
      },
      {
        "id": "sec-005-4",
        "text": "The first creates public data, and the second makes the same data secret for the server's owner.",
        "explanation": "Both parties can read the data. The purpose is to protect it from outsiders."
      }
    ],
    "correctOptionId": "sec-005-1",
    "explanation": "Symmetric encryption is fast but requires both parties to have the same secret key. Asymmetric methods let two parties agree on such a key over an open network, and signatures let the client verify the server's identity. Modern TLS usually uses an ephemeral key exchange, so that a later theft of the server's long-term key does not reveal old recorded sessions.",
    "takeaway": "Asymmetric methods establish trust and keys. Symmetric encryption carries the data."
  },
  {
    "id": "sec-006",
    "category": 7,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      9,
      23
    ],
    "passageId": null,
    "scenario": "An employee is eating dinner when the phone suddenly shows a request to approve a sign-in to the company's system. The employee is not trying to sign in. Two more requests arrive within a minute.",
    "question": "What is the best response?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-006-1",
        "text": "Approve one request so that the notifications stop and the evening can continue.",
        "explanation": "An approval could give an unauthorized person access to the account."
      },
      {
        "id": "sec-006-2",
        "text": "Ignore the requests, because the second factor has already solved the problem.",
        "explanation": "The account remains protected for the moment, but the password should be treated as exposed."
      },
      {
        "id": "sec-006-3",
        "text": "Turn off the second factor until the system stops sending incorrect requests.",
        "explanation": "This would remove the protection that is currently preventing access."
      },
      {
        "id": "sec-006-4",
        "text": "Deny and report the prompts, then change the password via a trusted route.",
        "explanation": "Somebody probably knows the password already and is waiting for an approval."
      }
    ],
    "correctOptionId": "sec-006-4",
    "explanation": "A request that you did not start is a warning. It often means that the first factor, the password, has been revealed. Repeated requests are used to tire people into approving one. Reporting lets the security team check sign-in attempts and protect others. Number matching or passkeys make this type of deception more difficult.",
    "takeaway": "Never approve a sign-in you did not start, and report it."
  },
  {
    "id": "sec-007",
    "category": 7,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      27
    ],
    "passageId": null,
    "scenario": "An accountant receives an email that appears to come from a regular supplier. It says that the supplier has a new bank account and that today's invoice must be paid there. The address ends with nordtra-supplies.example instead of the usual nordtrade-supplies.example.",
    "question": "How should the accountant verify the request?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-007-1",
        "text": "Reply to the email and ask whether the bank account really is correct.",
        "explanation": "The reply goes to the sender, who may be the person attempting the deception."
      },
      {
        "id": "sec-007-2",
        "text": "Call the supplier by using the number in the company's existing records.",
        "explanation": "An independent and previously known channel does not depend on information in the message."
      },
      {
        "id": "sec-007-3",
        "text": "Call the telephone number shown in the signature of the new message.",
        "explanation": "The sender controls the message and may have written a false number."
      },
      {
        "id": "sec-007-4",
        "text": "Check that the email contains the supplier's correct logo and invoice number.",
        "explanation": "Logos can be copied, and invoice numbers may have been obtained elsewhere."
      }
    ],
    "correctOptionId": "sec-007-2",
    "explanation": "Changed payment details combined with urgency and a slightly different domain are strong warning signs. Verification must take place through a channel that the sender has not chosen. A routine in which two people approve changed bank accounts protects even when one person is stressed or mistaken.",
    "takeaway": "Verify unusual requests through contact details you already had."
  },
  {
    "id": "sec-008",
    "category": 7,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      23,
      27
    ],
    "passageId": null,
    "scenario": "A user opens a link and arrives at a page that looks exactly like the bank's sign-in page. The password manager normally offers to fill in the password, but this time it offers nothing. The user has not changed any settings.",
    "question": "What should the user conclude?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-008-1",
        "text": "The bank has deleted the account, so a new account should be created on the page.",
        "explanation": "A missing suggestion says nothing about whether the account exists."
      },
      {
        "id": "sec-008-2",
        "text": "A different domain could explain it. Verify the address before signing in.",
        "explanation": "Password managers normally match a saved login to its domain, not to the page's appearance."
      },
      {
        "id": "sec-008-3",
        "text": "The password is too old, so it should be typed manually and then changed on the page.",
        "explanation": "Password managers do not normally withhold a login because of its age."
      },
      {
        "id": "sec-008-4",
        "text": "The password manager is faulty, so the password should be copied from it by hand.",
        "explanation": "Copying would circumvent a useful warning about a possibly false address."
      }
    ],
    "correctOptionId": "sec-008-2",
    "explanation": "A copied page can look identical to the original, but it cannot use the bank's exact domain. Because the program compares addresses, a missing suggestion can reveal a false page that a person would accept. There are harmless explanations too, such as a changed sign-in domain. The safe action is to open the bank through a saved bookmark or by typing its address.",
    "takeaway": "When autofill is silent, check the address before you type the password."
  },
  {
    "id": "sec-009",
    "category": 7,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      21
    ],
    "passageId": null,
    "scenario": "A small company has done what is reasonable to reduce the risk of a long interruption after a computer attack. The remaining risk would be expensive but unlikely. The company buys an insurance policy that covers part of the financial loss.",
    "question": "Which form of risk treatment is the insurance?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-009-1",
        "text": "Risk avoidance",
        "explanation": "This would mean ending the activity that creates the risk."
      },
      {
        "id": "sec-009-2",
        "text": "Risk mitigation",
        "explanation": "The earlier security measures reduced the risk. The policy does not make an attack less likely."
      },
      {
        "id": "sec-009-3",
        "text": "Risk acceptance",
        "explanation": "This would mean knowingly carrying the entire remaining loss without further measures."
      },
      {
        "id": "sec-009-4",
        "text": "Risk transfer",
        "explanation": "Part of the financial consequence is shared with or moved to the insurance company."
      }
    ],
    "correctOptionId": "sec-009-4",
    "explanation": "Common treatments are avoiding, reducing, transferring and accepting risk. They can be combined: the company first reduced the risk and now transfers some of the remaining cost. Responsibility for customers and information stays with the company, and the reputation cannot be insured in the same way.",
    "takeaway": "Insurance moves some of the cost. It does not remove the event or the responsibility."
  },
  {
    "id": "sec-010",
    "category": 7,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      22
    ],
    "passageId": null,
    "scenario": "A design agency copies its files every night to an external drive that is always connected to the file server. Ransomware encrypts both the server and the drive. The agency wants to protect itself better against a similar event.",
    "question": "Which improvement addresses this weakness most directly?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-010-1",
        "text": "Keep one regular copy offline or in storage where it cannot be changed.",
        "explanation": "The malware cannot then use the server's access rights to destroy every copy."
      },
      {
        "id": "sec-010-2",
        "text": "Copy the files to the same connected drive every hour instead of every night.",
        "explanation": "More frequent copies on the same reachable drive can be encrypted in the same attack."
      },
      {
        "id": "sec-010-3",
        "text": "Buy a larger external drive so that several copies fit beside each other.",
        "explanation": "All copies would still share the same weakness."
      },
      {
        "id": "sec-010-4",
        "text": "Give the backup folder a less obvious name so that it attracts less attention.",
        "explanation": "Malware can process every location it can write to, whatever the folder is called."
      }
    ],
    "correctOptionId": "sec-010-1",
    "explanation": "The two copies were reachable with the same permissions and were therefore affected by the same event. A common guideline is three copies, on two kinds of media, with one kept in another place, and at least one offline or immutable. Restoration must also be tested, since a copy that cannot be restored gives no protection.",
    "takeaway": "A backup should not be destroyable by the same event as the original."
  },
  {
    "id": "sec-011",
    "category": 7,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      21,
      28
    ],
    "passageId": null,
    "scenario": "A reporting program reads sales figures from a database every morning. For convenience, it has always signed in with the database administrator's account. The program never changes any data.",
    "question": "Which change follows the principle of least privilege?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-011-1",
        "text": "Keep the administrator account but change its password every morning.",
        "explanation": "The program would still have far more rights than its task requires."
      },
      {
        "id": "sec-011-2",
        "text": "Give all reporting programs a shared account with full rights to the sales data.",
        "explanation": "A shared account gives unnecessary rights and makes it difficult to trace actions."
      },
      {
        "id": "sec-011-3",
        "text": "Give the program its own account with read access to only the tables it needs.",
        "explanation": "A fault or a stolen password would then have a limited effect."
      },
      {
        "id": "sec-011-4",
        "text": "Let the program use a manager's personal account, since managers may read sales.",
        "explanation": "Personal accounts should not be used by programs, and the manager may have other rights."
      }
    ],
    "correctOptionId": "sec-011-3",
    "explanation": "The task requires reading from certain tables and nothing more. A dedicated account makes the rights visible, the logs clear and the password replaceable without affecting others. If the program contains a flaw, an attacker cannot use it to delete tables or create new users.",
    "takeaway": "Give each program its own identity with exactly the access it needs."
  },
  {
    "id": "sec-012",
    "category": 7,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      21,
      14
    ],
    "passageId": null,
    "scenario": "A consultant's assignment ended on Friday. The company disabled the consultant's main account the same day. On Monday it turned out that an access key created by the consultant for a cloud service was still working.",
    "question": "Which improvement in the process would prevent this best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-012-1",
        "text": "A longer password for the main account during the final week of each assignment.",
        "explanation": "The main account had already been disabled, and the key did not depend on its password."
      },
      {
        "id": "sec-012-2",
        "text": "A written promise that former consultants will not use any keys they still have.",
        "explanation": "An agreement can be useful, but it does not remove the technical access."
      },
      {
        "id": "sec-012-3",
        "text": "A warning message that appears whenever a consultant signs in to the cloud service.",
        "explanation": "A key used by a program does not require anyone to see a sign-in page."
      },
      {
        "id": "sec-012-4",
        "text": "Inventory accounts, sessions and keys and revoke them on departure.",
        "explanation": "Access can exist outside the main account, so it must be known before it can be removed."
      }
    ],
    "correctOptionId": "sec-012-4",
    "explanation": "Modern systems have many forms of access: accounts, active sessions, API keys, application tokens and shared passwords. A central account helps only for systems that are connected to it. Short-lived credentials reduce the problem further because they expire by themselves. Each key should have an owner and a purpose.",
    "takeaway": "Offboarding must cover every form of access, not only the main account."
  },
  {
    "id": "sec-013",
    "category": 7,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      27
    ],
    "passageId": null,
    "scenario": "A finance employee receives a phone call. The voice sounds exactly like the company's managing director, who urgently wants a large transfer to be made and asks for secrecy. The company has a rule that two people must approve large payments.",
    "question": "Which action is most appropriate?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-013-1",
        "text": "Make the transfer, since a familiar voice is a dependable form of identification.",
        "explanation": "Voices can be imitated or generated, and recognition is not an approved control."
      },
      {
        "id": "sec-013-2",
        "text": "Ask the caller several personal questions and make the transfer if they are answered.",
        "explanation": "Personal information may have been collected in advance."
      },
      {
        "id": "sec-013-3",
        "text": "Follow the two-person rule and call the director back through a known number.",
        "explanation": "The procedure works regardless of how convincing the voice is."
      },
      {
        "id": "sec-013-4",
        "text": "Reduce the amount to just below the limit so that the second approval is unnecessary.",
        "explanation": "This deliberately circumvents the control that protects the company."
      }
    ],
    "correctOptionId": "sec-013-3",
    "explanation": "The caller combines authority, urgency and secrecy, which are common elements in social engineering. The secrecy is intended to keep the employee from asking somebody else. A good procedure protects the employee as well: nobody has to judge alone whether a voice is genuine. Management should support staff who follow the rule even when the request is real.",
    "takeaway": "Rely on the procedure, especially when somebody asks you to make an exception."
  },
  {
    "id": "sec-014",
    "category": 7,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      22,
      21
    ],
    "passageId": null,
    "scenario": "A laptop shows clear signs of ransomware. It is connected to the office network, and files in a shared folder have started to change. The incident team wants to limit the damage and also find out how the attack began.",
    "question": "Which first action balances the two goals best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-014-1",
        "text": "Install the operating system again at once so that the user can continue to work.",
        "explanation": "This removes traces and does not stop other computers that may already be affected."
      },
      {
        "id": "sec-014-2",
        "text": "Isolate it from all networks and leave it powered on for the response team.",
        "explanation": "Isolation stops the spread, while evidence in memory is preserved for the investigation."
      },
      {
        "id": "sec-014-3",
        "text": "Leave the laptop connected so that the team can observe which files are changed next.",
        "explanation": "Continued access lets the damage in the shared folder grow."
      },
      {
        "id": "sec-014-4",
        "text": "Restore the shared folder immediately while the laptop is still connected.",
        "explanation": "The restored files could be encrypted again by the same computer."
      }
    ],
    "correctOptionId": "sec-014-2",
    "explanation": "Containment comes before recovery. Disconnecting the network stops communication and changes to shared files. If the computer is shut down, information in RAM is lost, such as active processes and connections. There are exceptions: if encryption of important local files is continuing, turning the computer off may be the lesser harm. The organization's incident plan should state who decides.",
    "takeaway": "Contain first, preserve evidence, and recover only when the source is under control."
  },
  {
    "id": "sec-015",
    "category": 7,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      21
    ],
    "passageId": null,
    "scenario": "A team can correct only one of two vulnerabilities this week. The first has the severity score 9.8 and is found on an isolated test computer without important data. The second has the score 7.5, is found in the public customer portal, and similar organizations are currently being attacked through it.",
    "question": "Which vulnerability should be corrected first, and why?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-015-1",
        "text": "The one in the portal, because exposure, active use and impact make its risk greater.",
        "explanation": "The score describes technical severity but not the organization's whole situation."
      },
      {
        "id": "sec-015-2",
        "text": "The one on the test computer, because the highest score always means the highest risk.",
        "explanation": "The isolation and the lack of important data reduce both likelihood and impact."
      },
      {
        "id": "sec-015-3",
        "text": "The one on the test computer, because isolated computers are the most difficult to update.",
        "explanation": "Difficulty is a practical matter and does not make the risk greater."
      },
      {
        "id": "sec-015-4",
        "text": "Neither of them, because two vulnerabilities of different severity cannot be compared.",
        "explanation": "Prioritizing means precisely that likelihood and impact are weighed in context."
      }
    ],
    "correctOptionId": "sec-015-1",
    "explanation": "A base score describes the characteristics of a vulnerability in general. Priority also requires information about exposure, the asset's value, existing protection and whether the vulnerability is being used in attacks. The portal is reachable by everyone, contains customer data, and is of a type that is being attacked now. The test computer should be corrected afterwards or remain isolated.",
    "takeaway": "Prioritize by risk in your environment, not by severity score alone."
  },
  {
    "id": "sec-016",
    "category": 7,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      22,
      26
    ],
    "passageId": null,
    "scenario": "Ransomware became visible on May 20. The investigation shows that an unknown program was installed on May 6. The company has complete daily backups from the last 30 days, and business data has been correct until May 20.",
    "question": "Which recovery plan is most reasonable?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-016-1",
        "text": "Rebuild systems from clean sources, then restore checked data from May 19.",
        "explanation": "Programs may have been affected since May 6, while the data itself can be used from later copies."
      },
      {
        "id": "sec-016-2",
        "text": "Restore entire computers from May 19, since that was the last day before the visible attack.",
        "explanation": "The unknown program had already been installed and could return with the system copy."
      },
      {
        "id": "sec-016-3",
        "text": "Restore everything from May 5 and discard all data that was created afterwards without examining it.",
        "explanation": "This avoids the program but gives up two weeks of data that is probably usable."
      },
      {
        "id": "sec-016-4",
        "text": "Remove the encrypted files and continue to use the same computers without other changes.",
        "explanation": "The unknown program and the original weakness could remain."
      }
    ],
    "correctOptionId": "sec-016-1",
    "explanation": "The visible attack and the first intrusion are two different points in time. System images from after May 6 cannot be trusted. Data and executable parts can be treated separately: systems are installed from known sources, and data is restored from a later copy after examination. The original way in must be closed and passwords changed before the systems are connected again.",
    "takeaway": "Separate the restoration of trusted systems from the restoration of recent data."
  },
  {
    "id": "sec-017",
    "category": 7,
    "difficulty": "advanced",
    "format": "code",
    "relatedLessons": [
      18,
      21
    ],
    "passageId": null,
    "scenario": null,
    "question": "This Python 3 function uses a sqlite3 cursor. Which replacement for cursor.execute(sql) keeps the email address separate from the SQL instructions?",
    "code": "def find_user(cursor, email):\n    sql = \"SELECT id FROM users WHERE email = '\" + email + \"'\"\n    cursor.execute(sql)\n    return cursor.fetchone()",
    "language": "python",
    "data": null,
    "options": [
      {
        "id": "sec-017-1",
        "text": "cursor.execute(f\"SELECT id FROM users WHERE email = '{email}'\")",
        "explanation": "An f-string also builds the text into the statement and has the same problem."
      },
      {
        "id": "sec-017-2",
        "text": "cursor.execute(\"SELECT id FROM users WHERE email = ?\", (email,))",
        "explanation": "The statement and the value are sent separately, so the value is always treated as data."
      },
      {
        "id": "sec-017-3",
        "text": "cursor.execute(sql.strip())",
        "explanation": "Removing spaces at the ends does not separate the value from the statement."
      },
      {
        "id": "sec-017-4",
        "text": "cursor.execute(str(sql))",
        "explanation": "The variable is already a string, so nothing changes."
      }
    ],
    "correctOptionId": "sec-017-2",
    "explanation": "The problem arises when data and instructions are mixed in one string. With a parameterized query, the structure of the statement is fixed before the value is used. The question mark is the placeholder used by Python's sqlite3 module. Other database libraries may use another symbol. The database account should also have limited rights as an extra layer.",
    "takeaway": "Use parameters to keep data separate from SQL instructions."
  },
  {
    "id": "sec-018",
    "category": 7,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      26
    ],
    "passageId": null,
    "scenario": "An office computer has antivirus software installed, and real-time protection is active. A well-known harmful file that was identified by the manufacturer ten days ago is not detected. The program shows that its last successful update was three weeks ago.",
    "question": "Which action should come first?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-018-1",
        "text": "Turn off real-time protection so that the full scan can work without interruption.",
        "explanation": "This would weaken the protection and does not solve the missing updates."
      },
      {
        "id": "sec-018-2",
        "text": "Install a second antivirus program with real-time protection beside the first one.",
        "explanation": "Two such programs often interfere with each other, and the original fault remains."
      },
      {
        "id": "sec-018-3",
        "text": "Restore the updates, update the program and then run a new scan.",
        "explanation": "The program lacks the information that was published after its last update."
      },
      {
        "id": "sec-018-4",
        "text": "Rename the harmful file so that the program treats it as a new file.",
        "explanation": "The name does not solve the problem of missing detection information."
      }
    ],
    "correctOptionId": "sec-018-3",
    "explanation": "Antivirus software combines several methods, including signatures of known files and analysis of behavior. The file became known ten days ago, but the computer received its latest information three weeks ago. The reason why the updates stopped must also be found, for example a blocked connection or an expired license. The file should be isolated during the work.",
    "takeaway": "Protection that is active but not updated has gaps for newly identified threats."
  },
  {
    "id": "sec-019",
    "category": 7,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      24,
      28
    ],
    "passageId": null,
    "scenario": "A library's website suddenly shows a certificate warning to all visitors. The address is correct, and the page worked yesterday. The browser's details say that the certificate was valid until 23:59 yesterday.",
    "question": "What should the library do?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-019-1",
        "text": "Ask the visitors to ignore the warning until the certificate starts working again.",
        "explanation": "The certificate does not become valid again by itself, and visitors would learn an unsafe habit."
      },
      {
        "id": "sec-019-2",
        "text": "Change the website back to HTTP so that no certificate is needed.",
        "explanation": "This would remove encryption and the verification of the server."
      },
      {
        "id": "sec-019-3",
        "text": "Buy a new domain name, since an expired certificate blocks the old name permanently.",
        "explanation": "A new certificate can be issued for the same domain."
      },
      {
        "id": "sec-019-4",
        "text": "Renew the certificate and set up automatic renewal with monitoring.",
        "explanation": "This corrects the expired certificate and reduces the risk that it happens again."
      }
    ],
    "correctOptionId": "sec-019-4",
    "explanation": "Certificates are valid for a limited time. After the end date, browsers no longer accept them as valid evidence of the server's identity. An expired certificate does not mean that the site has been attacked, but visitors cannot easily distinguish an administrative mistake from a real problem. Automatic renewal together with a warning well in advance is the usual solution.",
    "takeaway": "Certificates expire on a known date, so renewal should be automatic and monitored."
  },
  {
    "id": "sec-020",
    "category": 7,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      25
    ],
    "passageId": null,
    "scenario": "A firewall reads its rules from top to bottom and uses the first one that matches. The office network 10.2.0.0/16 must not reach the payroll server, except for the address 10.2.0.15. The administrator has written these rules, but 10.2.0.15 is still blocked.",
    "question": "Which change gives the intended result?",
    "code": null,
    "language": null,
    "data": "Order | Source      | Destination    | Action\n1     | 10.2.0.0/16 | Payroll server | Deny\n2     | 10.2.0.15   | Payroll server | Allow\n3     | Any         | Any            | Deny",
    "options": [
      {
        "id": "sec-020-1",
        "text": "Add another copy of rule 2 at the end of the list to make it stronger.",
        "explanation": "Rule 1 would still match first, so the copy would never be used."
      },
      {
        "id": "sec-020-2",
        "text": "Change rule 1 from Deny to Allow for the entire office network.",
        "explanation": "The address would then work, but so would every other computer in the office."
      },
      {
        "id": "sec-020-3",
        "text": "Move the rule for 10.2.0.15 above the rule for the entire office network.",
        "explanation": "The specific exception then matches before the general denial."
      },
      {
        "id": "sec-020-4",
        "text": "Change rule 3 so that it allows all traffic which has not been matched before.",
        "explanation": "The address already matches rule 1, and the change would open the network to other traffic."
      }
    ],
    "correctOptionId": "sec-020-3",
    "explanation": "The address 10.2.0.15 belongs to 10.2.0.0/16 and therefore matches rule 1. In a first-match firewall, no further rules are then examined. Specific exceptions must come before general rules. Here rule 1 could later prove unnecessary because rule 3 denies the rest anyway, but a clear rule can be useful for documentation and logging.",
    "takeaway": "In a first-match firewall, place specific rules before general ones."
  },
  {
    "id": "sec-021",
    "category": 7,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      14,
      23
    ],
    "passageId": null,
    "scenario": "An employee's email password was stolen. The employee changed it on Monday and activated a second factor. On Wednesday, messages are still being read by an unauthorized person. The log shows no new sign-ins since Sunday.",
    "question": "Which explanation should the team investigate first?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-021-1",
        "text": "A session or application token from before the change is still valid.",
        "explanation": "Existing access may continue without a new sign-in until it is revoked."
      },
      {
        "id": "sec-021-2",
        "text": "The new password has already been guessed despite the second factor.",
        "explanation": "This would normally create a new sign-in event, but the log shows none."
      },
      {
        "id": "sec-021-3",
        "text": "The second factor does not work with passwords that have been changed.",
        "explanation": "The second factor applies to sign-ins with the new password as well."
      },
      {
        "id": "sec-021-4",
        "text": "The email program shows the unauthorized person old messages from Sunday.",
        "explanation": "Local copies might explain old messages, but not that new messages are still being read."
      }
    ],
    "correctOptionId": "sec-021-1",
    "explanation": "A password is used at sign-in, after which the service often issues a session or token. In some systems it continues to work after the password has been changed. The team should end all sessions, revoke connected applications and check forwarding rules, which can also send messages to an outsider without any sign-in.",
    "takeaway": "After an account has been taken over, revoke sessions and tokens as well as the password."
  },
  {
    "id": "sec-022",
    "category": 7,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      23,
      21
    ],
    "passageId": null,
    "scenario": null,
    "question": "The system locks an account after five failed sign-ins. Which conclusion and protective measure fit the log best?",
    "code": null,
    "language": null,
    "data": "Account               | Failed sign-ins (02:00-02:10) | Source address\nanna                  | 1                             | 203.0.113.8\nbilal                 | 1                             | 203.0.113.8\ncarin                 | 1                             | 203.0.113.8\n... 240 more accounts | 1 each                        | 203.0.113.8",
    "options": [
      {
        "id": "sec-022-1",
        "text": "Many employees forgot their passwords at once, so the lock should be removed for the entire company.",
        "explanation": "One attempt per account from one address at night makes this explanation unlikely."
      },
      {
        "id": "sec-022-2",
        "text": "One employee is guessing their own password, so only the account named anna needs to be examined.",
        "explanation": "More than 240 different accounts are affected from the same address."
      },
      {
        "id": "sec-022-3",
        "text": "The lock has worked for each account, so no measure is needed until five attempts are reached.",
        "explanation": "The lock has never been activated and was not designed to see this pattern."
      },
      {
        "id": "sec-022-4",
        "text": "Possible password spraying. Apply cross-account rate limits and require MFA.",
        "explanation": "The pattern stays below the limit for each account but is clear when the source is examined."
      }
    ],
    "correctOptionId": "sec-022-4",
    "explanation": "A lock for each account detects many attempts against one account. Here the attempts are spread over many accounts, a pattern called password spraying. Detection must therefore combine events by source, time and number of accounts. A second factor, blocking of common passwords and limits on suspicious sources reduce the risk. The team should also check whether any attempt succeeded.",
    "takeaway": "Some patterns are visible only when events from many accounts are analyzed together."
  },
  {
    "id": "sec-023",
    "category": 7,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      24,
      21
    ],
    "passageId": "p7",
    "scenario": null,
    "question": "Why was the original encryption of limited value if somebody obtained the entire backup server?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-023-1",
        "text": "The algorithm was too old to protect information about patients.",
        "explanation": "The passage describes the algorithm as strong and modern."
      },
      {
        "id": "sec-023-2",
        "text": "The key was stored in the same place as the encrypted copies.",
        "explanation": "Whoever had the server therefore had everything needed to read the data."
      },
      {
        "id": "sec-023-3",
        "text": "The copies were encrypted only after they had left the clinic.",
        "explanation": "The passage does not claim this. It identifies the location of the key as the problem."
      },
      {
        "id": "sec-023-4",
        "text": "The clinic used one separate key for each of its 60 employees.",
        "explanation": "No such arrangement is described."
      }
    ],
    "correctOptionId": "sec-023-2",
    "explanation": "Encryption protects data against someone who has the encrypted data but not the key. When the two are stored together, this condition is not met. The choice of algorithm and the length of the key do not matter if the key can simply be read from a file.",
    "takeaway": "Encryption is only as strong as the protection of its key."
  },
  {
    "id": "sec-024",
    "category": 7,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      24,
      21
    ],
    "passageId": "p7",
    "scenario": null,
    "question": "Which conclusion about the clinic's final design follows best from the passage?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "sec-024-1",
        "text": "It makes the encryption stronger, because four people now know the key instead of two people.",
        "explanation": "The people may activate a recovery account. The passage does not say that they know the key."
      },
      {
        "id": "sec-024-2",
        "text": "It balances secrecy against the ability to recover, and exercises test whether the balance works.",
        "explanation": "Any two of four people can restore the data, and the practice reveals missing roles or skills."
      },
      {
        "id": "sec-024-3",
        "text": "It removes the need for logs, because no decision is any longer made by a single person.",
        "explanation": "The log is an important part of the design and shows every use of the key."
      },
      {
        "id": "sec-024-4",
        "text": "It lets the backup server restore data on its own if all authorized people are unavailable.",
        "explanation": "The server has no permission to decrypt, and this is intentional."
      }
    ],
    "correctOptionId": "sec-024-2",
    "explanation": "The first design had weak confidentiality. The second had strong confidentiality but failed the restoration test because one person was missing. With two of four, the clinic keeps the requirement that two people cooperate but tolerates two being absent. The exercise is essential, because the weakness was not visible in any document.",
    "takeaway": "Protection must keep outsiders out without locking the owner out."
  },
  {
    "id": "ai-001",
    "category": 8,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": null,
    "question": "A spam filter previously used rules written by hand. The company replaces it with a machine learning model. What is the most fundamental difference?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-001-1",
        "text": "The model understands the sender's intentions and therefore no longer makes mistakes.",
        "explanation": "It uses statistical patterns and can make both types of errors."
      },
      {
        "id": "ai-001-2",
        "text": "The model works without data because machine learning replaces the need for examples.",
        "explanation": "Examples are the basis of the training."
      },
      {
        "id": "ai-001-3",
        "text": "The model is a program without code, so it cannot contain any faults from its developers.",
        "explanation": "Code, data and design decisions can all introduce faults."
      },
      {
        "id": "ai-001-4",
        "text": "The model derives its decision patterns from examples instead of rules written individually.",
        "explanation": "The developers choose the data, the features and the method, while training sets the parameters."
      }
    ],
    "correctOptionId": "ai-001-4",
    "explanation": "In a rule-based system, a person writes for example \"if the subject contains X, then...\". In machine learning, an algorithm adjusts parameters so that the output fits labeled examples. This can capture patterns that are difficult to describe, but the result depends on the data and must be evaluated on messages that were not used for training.",
    "takeaway": "Machine learning gets its decision patterns from data, so the data shapes the result."
  },
  {
    "id": "ai-002",
    "category": 8,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": null,
    "question": "Why can a large language model produce a convincing reference to a book that does not exist?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-002-1",
        "text": "Predicting plausible tokens does not by itself verify the reference.",
        "explanation": "A correct-looking reference can be statistically plausible even when the book is invented."
      },
      {
        "id": "ai-002-2",
        "text": "It stores every document exactly but sometimes opens the wrong file in its database.",
        "explanation": "A model does not normally look up text in a complete archive of its training documents."
      },
      {
        "id": "ai-002-3",
        "text": "It invents references only when the user writes a question with incorrect grammar.",
        "explanation": "Grammatically correct questions can lead to invented answers too."
      },
      {
        "id": "ai-002-4",
        "text": "It translates every answer through several languages, and titles are lost on the way.",
        "explanation": "This is not how a language model normally generates its answers."
      }
    ],
    "correctOptionId": "ai-002-1",
    "explanation": "The model has learned patterns in language, including what references look like. Author, title and year can each be plausible while the combination is false. Access to sources can reduce the problem, but the output must still be compared with the source. Fluent language is not evidence of a correct fact.",
    "takeaway": "A language model is optimized for plausible text, so important facts need verification."
  },
  {
    "id": "ai-003",
    "category": 8,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": null,
    "question": "What is changed when a neural network is trained with labeled examples and gradient descent?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-003-1",
        "text": "The labels are adjusted until they agree with the network's first predictions.",
        "explanation": "The labels are the target. Changing them would remove the information to learn from."
      },
      {
        "id": "ai-003-2",
        "text": "A new rule in ordinary text is written for every example in the training data.",
        "explanation": "The learned patterns are found in numerical weights and not in a list of text rules."
      },
      {
        "id": "ai-003-3",
        "text": "The weights are adjusted in small steps that are intended to reduce the loss.",
        "explanation": "The gradient shows how the loss changes when each weight changes."
      },
      {
        "id": "ai-003-4",
        "text": "The number of layers is increased automatically whenever an example is misclassified.",
        "explanation": "In ordinary training, the architecture is fixed while its parameters are adjusted."
      }
    ],
    "correctOptionId": "ai-003-3",
    "explanation": "The network calculates a prediction, and a loss function measures how far it is from the label. Backpropagation calculates the gradient for each weight. The optimizer then changes the weights in a direction that lowers the loss locally. The process is repeated many times. A low training loss does not by itself show that the network works on new data.",
    "takeaway": "Training adjusts weights to reduce a measured error."
  },
  {
    "id": "ai-004",
    "category": 8,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": "An online store has purchase data for 80,000 customers. It wants to discover groups with similar shopping behavior. No groups have been defined in advance, and no customer has a label.",
    "question": "Which type of method suits the task best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-004-1",
        "text": "Classification, a form of supervised learning",
        "explanation": "It requires examples with known classes, which the store does not have."
      },
      {
        "id": "ai-004-2",
        "text": "Regression, a form of supervised learning",
        "explanation": "It predicts a numerical value from examples with known values."
      },
      {
        "id": "ai-004-3",
        "text": "A test suite, a form of software quality control",
        "explanation": "It checks the behavior of a program but does not find customer groups."
      },
      {
        "id": "ai-004-4",
        "text": "Clustering, a form of unsupervised learning",
        "explanation": "It looks for structure in the data without known answers for each customer."
      }
    ],
    "correctOptionId": "ai-004-4",
    "explanation": "Clustering groups customers by similarity in selected variables, such as purchase frequency and average order value. The method does not say what the groups mean. The store has to interpret them, check whether they are stable and decide whether they are useful. The choice of variables and scaling strongly influences the result.",
    "takeaway": "Without labels, unsupervised methods can suggest structure, but people must interpret it."
  },
  {
    "id": "ai-005",
    "category": 8,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": "A streaming service trains a model to predict which customers will cancel next month. The model reaches 99% accuracy on historical data. One input column is called \"cancellation_reason\" and is filled in only after a customer has cancelled.",
    "question": "What is the most serious problem?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-005-1",
        "text": "The model uses too few columns, because every prediction needs at least 100 of them.",
        "explanation": "There is no such general minimum number."
      },
      {
        "id": "ai-005-2",
        "text": "The accuracy is too high, because models should be trained to stop at 90 percent.",
        "explanation": "No such limit exists. The high value is suspicious because of the leaked column."
      },
      {
        "id": "ai-005-3",
        "text": "The input contains information that is not available when the prediction must be made.",
        "explanation": "This is data leakage, and it makes the historical result misleadingly good."
      },
      {
        "id": "ai-005-4",
        "text": "The column contains text, and machine learning methods can use only whole numbers.",
        "explanation": "Text can be transformed into features. That is not the central problem."
      }
    ],
    "correctOptionId": "ai-005-3",
    "explanation": "A filled-in reason almost directly reveals that the customer has cancelled. In real use, the field is empty for everyone at the time of the prediction. The model has therefore learned a shortcut. The column must be removed, and all features should be created from information known at the chosen point in time. The evaluation should then be repeated on a later period.",
    "takeaway": "Use only information that would have existed at the moment of the prediction."
  },
  {
    "id": "ai-006",
    "category": 8,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": "A municipality wants an assistant that answers questions about its own rules. The rules change several times a month, and every answer must refer to the current source. The general language model was not trained on these rules.",
    "question": "Which solution fits the requirements best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-006-1",
        "text": "Train a new language model from the beginning every time one of the rules is changed.",
        "explanation": "This would be very expensive, slow and still would not guarantee correct references."
      },
      {
        "id": "ai-006-2",
        "text": "Retrieve current rules with sources and include them in the model input.",
        "explanation": "The source can be updated without new training and shown together with the answer."
      },
      {
        "id": "ai-006-3",
        "text": "Ask the model to answer with greater confidence when it is uncertain about a rule.",
        "explanation": "Confident wording does not add knowledge and may make errors harder to notice."
      },
      {
        "id": "ai-006-4",
        "text": "Increase the randomness of the answers so that the correct rule appears sooner or later.",
        "explanation": "More variation does not make an unknown or changed rule available."
      }
    ],
    "correctOptionId": "ai-006-2",
    "explanation": "Retrieval-augmented generation separates the knowledge source from the model. The system searches the current documents and places relevant passages in the context. Errors can still arise if the search misses the correct passage or if the model misinterprets it. The answer should therefore link to the source, and the system should be able to say that it found no support.",
    "takeaway": "For changing knowledge, give the model current sources instead of relying on its training."
  },
  {
    "id": "ai-007",
    "category": 8,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": "A company trains a model on ten years of its own recruitment decisions. The label is whether a person was hired. Gender has been removed from the data, but applicants from two schools with mostly male students receive clearly higher scores. The company calls the model neutral.",
    "question": "Which assessment is best supported?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-007-1",
        "text": "The model may reproduce earlier decisions through variables that are related to gender.",
        "explanation": "Both the historical label and the substitute variables can carry an old pattern into the result."
      },
      {
        "id": "ai-007-2",
        "text": "The model is neutral, because a characteristic that has been removed cannot influence it.",
        "explanation": "Other variables can contain indirect information about the characteristic."
      },
      {
        "id": "ai-007-3",
        "text": "The model is unbiased, because ten years of data always represents the best applicants.",
        "explanation": "The label shows who was hired, not who would have performed best."
      },
      {
        "id": "ai-007-4",
        "text": "The model needs only more data of the same kind, because errors then cancel each other out.",
        "explanation": "More data with the same systematic pattern can make the pattern more certain, not more fair."
      }
    ],
    "correctOptionId": "ai-007-1",
    "explanation": "There are two separate problems. The label measures earlier decisions, which may have been biased, and not suitability. In addition, the school functions as a proxy variable. The company should question what the label means, compare outcomes and errors between groups, and consider whether the model should be used at all. Human oversight helps only if people have the time and authority to disagree.",
    "takeaway": "Removing a sensitive column does not remove patterns stored in labels and related variables."
  },
  {
    "id": "ai-008",
    "category": 8,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": "A user has a very long conversation with an AI assistant. At the beginning, the user wrote that all answers should be in British English. After many long messages, the assistant changes to American spelling. A new conversation with the same instruction works correctly.",
    "question": "What is a likely explanation?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-008-1",
        "text": "The first instruction no longer fits in the context that the model receives.",
        "explanation": "Models have a limited context, and applications may shorten or remove old messages."
      },
      {
        "id": "ai-008-2",
        "text": "The model has been retrained during the conversation and has replaced its language.",
        "explanation": "Ordinary use of a chat does not normally change the model's weights during the conversation."
      },
      {
        "id": "ai-008-3",
        "text": "The user's computer has too little storage space for British spelling.",
        "explanation": "Spelling is not governed by the free space on the user's computer."
      },
      {
        "id": "ai-008-4",
        "text": "The assistant has checked the user's location and concluded that they have moved.",
        "explanation": "Nothing in the description points to this."
      }
    ],
    "correctOptionId": "ai-008-1",
    "explanation": "The text is divided into tokens, and a model can take only a limited number of them into account at once. In long conversations, the application may cut off, summarize or remove earlier parts. Even instructions that are still included can have less influence among a large amount of text. Repeating important requirements or starting a new conversation often helps.",
    "takeaway": "A model can follow only the instructions that are still present in its context."
  },
  {
    "id": "ai-009",
    "category": 8,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which statement about the fraud detection model is correct?",
    "code": null,
    "language": null,
    "data": "Actual class | Predicted fraud | Predicted normal\nFraud        | 40              | 10\nNormal       | 90              | 9,860",
    "options": [
      {
        "id": "ai-009-1",
        "text": "It finds 31% of the fraud cases, but most of its alarms are correct.",
        "explanation": "This mixes up recall and precision."
      },
      {
        "id": "ai-009-2",
        "text": "It finds 80% of the fraud cases, but most of its alarms are false.",
        "explanation": "Recall is 40 / 50 = 80%, and precision is 40 / 130, or about 31%."
      },
      {
        "id": "ai-009-3",
        "text": "It finds 99% of the fraud cases, since 99% of all predictions are correct.",
        "explanation": "Accuracy is 9,900 / 10,000 = 99%, but it is dominated by the normal cases."
      },
      {
        "id": "ai-009-4",
        "text": "It finds 44% of the fraud cases, since there are 40 correct and 90 false alarms.",
        "explanation": "40 / 90 compares two types of alarm and is neither recall nor precision."
      }
    ],
    "correctOptionId": "ai-009-2",
    "explanation": "There are 50 actual fraud cases, of which 40 are found. That gives a recall of 80%. There are 130 alarms, of which 40 are correct. That gives a precision of about 31%. A model that always answers normal would have 99.5% accuracy and find no fraud at all, so accuracy alone is misleading here.",
    "takeaway": "For rare events, examine precision and recall separately."
  },
  {
    "id": "ai-010",
    "category": 8,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      8
    ],
    "passageId": null,
    "scenario": null,
    "question": "A model warns about faults in machines. A missed fault costs 10,000 kr, and a false alarm costs 500 kr. Which threshold gives the lowest cost on this validation data?",
    "code": null,
    "language": null,
    "data": "Threshold | Missed faults | False alarms\n0.3       | 2             | 60\n0.5       | 6             | 20\n0.7       | 12            | 5",
    "options": [
      {
        "id": "ai-010-1",
        "text": "0.5, with a cost of 70,000 kr",
        "explanation": "The calculation is correct, but the threshold 0.3 costs 20,000 kr less."
      },
      {
        "id": "ai-010-2",
        "text": "0.7, with a cost of 122,500 kr",
        "explanation": "Few false alarms do not compensate for twelve expensive missed faults."
      },
      {
        "id": "ai-010-3",
        "text": "0.3, with a cost of 50,000 kr",
        "explanation": "2 × 10,000 + 60 × 500 = 50,000 kr, which is the lowest of the three totals."
      },
      {
        "id": "ai-010-4",
        "text": "0.7, since it has the fewest errors in total",
        "explanation": "It has 17 errors against 62 and 26, but the two types of error do not cost the same."
      }
    ],
    "correctOptionId": "ai-010-3",
    "explanation": "The costs are 20,000 + 30,000 = 50,000 kr for 0.3, 60,000 + 10,000 = 70,000 kr for 0.5, and 120,000 + 2,500 = 122,500 kr for 0.7. The model is identical in all three cases. Only the limit for a warning changes. The choice should be confirmed on separate data, and 60 false alarms must also be manageable for the staff.",
    "takeaway": "Choose a threshold by the consequences of the errors, not by their number."
  },
  {
    "id": "ai-011",
    "category": 8,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      8
    ],
    "passageId": "p8",
    "scenario": null,
    "question": "Why did the first test give an overly positive picture of the assistant?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-011-1",
        "text": "Its messages had been written by the model, which therefore recognized its own answers.",
        "explanation": "The passage states that the test used old customer messages."
      },
      {
        "id": "ai-011-2",
        "text": "Its experts accepted every suggestion because the project had already been approved.",
        "explanation": "They judged 92% to be usable, and the approval came afterwards."
      },
      {
        "id": "ai-011-3",
        "text": "Its messages were so few that no percentage could be calculated from the result.",
        "explanation": "1,000 messages are enough for a percentage. The problem was what they represented."
      },
      {
        "id": "ai-011-4",
        "text": "Its messages were simpler than the customers' and older than the new subscriptions.",
        "explanation": "The sample represented neither the difficulty nor the later content of the real messages."
      }
    ],
    "correctOptionId": "ai-011-4",
    "explanation": "A test result applies to the type of data that was tested. The sample contained mostly short invoice questions because they were easy to collect. In addition, reality changed when new subscriptions were introduced. A larger sample with the same bias would not have solved either problem.",
    "takeaway": "A test set must resemble the situation in which the system will be used."
  },
  {
    "id": "ai-012",
    "category": 8,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      8
    ],
    "passageId": "p8",
    "scenario": null,
    "question": "What is the strongest reason, according to the passage, for not retraining the model immediately?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "ai-012-1",
        "text": "The acceptance rate of 71% showed that the employees were already satisfied with the suggestions.",
        "explanation": "The figure had fallen and also mixed factual errors with style."
      },
      {
        "id": "ai-012-2",
        "text": "The model had already been trained once, and a language model cannot be trained a second time.",
        "explanation": "The passage makes no such claim, and models can be trained further."
      },
      {
        "id": "ai-012-3",
        "text": "The error analysis traced most serious mistakes to missing information.",
        "explanation": "Access to an existing document reduced the errors without any training."
      },
      {
        "id": "ai-012-4",
        "text": "The 1,000 old messages had been deleted, so there was no longer any material to use for training.",
        "explanation": "The old test is still used according to the final paragraph."
      }
    ],
    "correctOptionId": "ai-012-3",
    "explanation": "The analyst separated the symptom, a falling rate, from its causes. When the serious errors were divided into categories, 60% proved to concern the new subscriptions. The remedy was therefore better access to knowledge. Retraining could have cost much more and would have become outdated at the next change of subscriptions.",
    "takeaway": "Analyze the errors before choosing a remedy."
  },
  {
    "id": "data-001",
    "category": 9,
    "difficulty": "intermediate",
    "format": "concept",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "A hospital stores patients' ages in a table, and doctors' notes as free text. Which statement about analyzing the two is correct?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-001-1",
        "text": "The ages can be summarized directly, while the notes usually need processing.",
        "explanation": "Structured fields have a fixed meaning and type, while free text varies in form."
      },
      {
        "id": "data-001-2",
        "text": "The notes can be summarized directly, while ages must first be translated into complete sentences.",
        "explanation": "Numerical columns are the easier material for calculations."
      },
      {
        "id": "data-001-3",
        "text": "The ages are unstructured, because the patients do not all have the same age in the table.",
        "explanation": "Variation in the values does not make data unstructured."
      },
      {
        "id": "data-001-4",
        "text": "The notes contain no information, because only columns with numbers can support an analysis.",
        "explanation": "Free text can contain important information, but it is harder to extract consistently."
      }
    ],
    "correctOptionId": "data-001-1",
    "explanation": "Structured data follows a defined model with columns and types, which makes filtering and aggregation easy. Unstructured data, such as text, images and sound, lacks such fields. It can be processed with search, manual coding or language technology, but the result must be checked, since the same fact can be written in many ways.",
    "takeaway": "Structure makes data easier to calculate with. It does not decide how valuable the data is."
  },
  {
    "id": "data-002",
    "category": 9,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      10,
      18
    ],
    "passageId": null,
    "scenario": null,
    "question": "In a sales data warehouse, one row in the fact table represents one product on one receipt. Which column belongs most naturally in a dimension table instead of the fact table?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-002-1",
        "text": "The quantity sold",
        "explanation": "This is a measured value for each receipt line and belongs in the fact table."
      },
      {
        "id": "data-002-2",
        "text": "The line's sales amount",
        "explanation": "This is a value to add up and has the same level of detail as the fact table."
      },
      {
        "id": "data-002-3",
        "text": "The key that points to the date",
        "explanation": "Fact tables contain keys that connect each event with its dimensions."
      },
      {
        "id": "data-002-4",
        "text": "The product's category name",
        "explanation": "It describes the product and is the same for many sales, so it fits in a product dimension."
      }
    ],
    "correctOptionId": "data-002-4",
    "explanation": "In a star schema, the fact table contains measurable events at a defined level of detail, known as the grain. The dimensions describe who, what, where and when. With the category in the product dimension, sales can be grouped by category without repeating the text on millions of rows. A clear grain also prevents values with different levels of detail from being mixed.",
    "takeaway": "Facts record measured events. Dimensions describe them."
  },
  {
    "id": "data-003",
    "category": 9,
    "difficulty": "intermediate",
    "format": "scenario",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": "A web store wants to know whether its new checkout makes it easier to complete a purchase. The store's total number of visitors varies greatly from week to week because of advertising.",
    "question": "Which key figure answers the question most directly?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-003-1",
        "text": "The total number of visitors to the website during the week",
        "explanation": "This is influenced by advertising and says little about the checkout."
      },
      {
        "id": "data-003-2",
        "text": "Completed purchases as a share of checkouts started",
        "explanation": "It follows the step that was changed and is less dependent on the number of visitors."
      },
      {
        "id": "data-003-3",
        "text": "The total revenue since the company was founded",
        "explanation": "It grows with time and cannot show the effect of a single change."
      },
      {
        "id": "data-003-4",
        "text": "The number of products available in the store's catalogue",
        "explanation": "The size of the range does not measure whether customers can finish the purchase."
      }
    ],
    "correctOptionId": "data-003-2",
    "explanation": "A useful key figure is connected to a decision and to the part of the process that has changed. The completion rate has the number of started checkouts as its denominator. It can still be affected by which customers the advertising attracts, so a controlled comparison between the old and the new version gives stronger evidence.",
    "takeaway": "Choose a measure that lies close to the change you want to evaluate."
  },
  {
    "id": "data-004",
    "category": 9,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": "A chain has 60 stores. Those that sent employees to a voluntary sales course have 18% higher sales on average than the others. The participating stores are mainly large stores in city centers. Management wants to conclude that the course caused the entire difference.",
    "question": "Which response is best justified?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-004-1",
        "text": "The course caused the difference, because the comparison includes as many as 60 different stores.",
        "explanation": "The number of stores does not remove systematic differences between the groups."
      },
      {
        "id": "data-004-2",
        "text": "Store size and location may explain both participation and sales, so a fairer comparison is needed.",
        "explanation": "These are possible confounding factors, and they were not evenly distributed."
      },
      {
        "id": "data-004-3",
        "text": "The course had no effect, because a correlation can never be connected with a cause.",
        "explanation": "A correlation does not prove a cause, but it does not rule one out either."
      },
      {
        "id": "data-004-4",
        "text": "The higher sales caused the course, because the results came before the comparison was made.",
        "explanation": "The time of the analysis says nothing about the order of the events."
      }
    ],
    "correctOptionId": "data-004-2",
    "explanation": "The groups differed before the course began. Better evidence would come from choosing participants at random, comparing similar stores, or following the change over time in both groups. Even then, the uncertainty should be reported. The correct conclusion is that the data is compatible with an effect but cannot show its size.",
    "takeaway": "Ask how the groups differed before the action whose effect you want to measure."
  },
  {
    "id": "data-005",
    "category": 9,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": "A delivery company has 200 drivers. It selects the ten who had the most delays in March and gives them extra training. In April, their average number of delays is 35% lower. No other drivers received training, and the number of delays varies considerably from month to month.",
    "question": "What should be done before the training is declared successful?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-005-1",
        "text": "Calculate the improvement with more decimals, since 35% is too rough a figure for a decision.",
        "explanation": "More decimals do not answer what caused the change."
      },
      {
        "id": "data-005-2",
        "text": "Train the ten best drivers as well, since their results would show whether the training works.",
        "explanation": "They are extreme in the other direction and would probably get worse for the same statistical reason."
      },
      {
        "id": "data-005-3",
        "text": "Compare with the company's result for March, since that month was the reason for the selection.",
        "explanation": "March is already the starting point and was chosen because of its extreme values."
      },
      {
        "id": "data-005-4",
        "text": "Compare similar untrained drivers to account for regression toward the mean.",
        "explanation": "Part of the improvement would probably have occurred without the training."
      }
    ],
    "correctOptionId": "data-005-4",
    "explanation": "The drivers were selected for an unusually bad month. Some of the delays were due to chance, such as roadworks or weather. In the next month, the result is therefore expected to be closer to normal. This is called regression to the mean. If 20 drivers with the most delays are divided randomly into trained and untrained groups, the difference between the groups gives a better estimate of the effect.",
    "takeaway": "A group selected for extreme values often improves without any help."
  },
  {
    "id": "data-006",
    "category": 9,
    "difficulty": "intermediate",
    "format": "troubleshooting",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": "A report shows sales of 98 in one month and 102 in the next. In the diagram, the second column appears to be five times as tall as the first. All of the numbers in the source are correct.",
    "question": "What should be corrected in the diagram?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-006-1",
        "text": "The vertical axis, which should start at zero for these columns",
        "explanation": "With a start at 97, the heights become 1 and 5, although the values differ by about 4%."
      },
      {
        "id": "data-006-2",
        "text": "The colors, which should be the same as in the company's logotype",
        "explanation": "Color can affect clarity but does not explain the misleading heights."
      },
      {
        "id": "data-006-3",
        "text": "The source, where both of the months should be replaced with equal values",
        "explanation": "The numbers are correct and must not be changed to alter the impression."
      },
      {
        "id": "data-006-4",
        "text": "The title, which should say that sales are five times higher than before",
        "explanation": "This would confirm the incorrect interpretation."
      }
    ],
    "correctOptionId": "data-006-1",
    "explanation": "The length of a column represents the entire value. When the axis is cut off, the relation between the lengths is no longer the relation between the values. The increase is 102 / 98 - 1, or about 4%. A line diagram may sometimes use a shortened axis to show small changes, but this must be clear and must not exaggerate their importance.",
    "takeaway": "Column charts should normally start at zero because their length carries the meaning."
  },
  {
    "id": "data-007",
    "category": 9,
    "difficulty": "advanced",
    "format": "troubleshooting",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": "A nightly ETL process adds yesterday's sales to a data warehouse. One night the connection failed after the data had been written but before the process received the confirmation. The process was run again, and the day's sales became exactly twice as high as they should be.",
    "question": "Which change makes repeated runs safe?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-007-1",
        "text": "Run the process one hour later so that the source has more time to finish.",
        "explanation": "The timing did not cause the duplication, and a new failure could occur at any time."
      },
      {
        "id": "data-007-2",
        "text": "Divide the day's sales by two whenever the process has been run again.",
        "explanation": "This hides the fault and gives an incorrect result if only some of the rows are duplicated."
      },
      {
        "id": "data-007-3",
        "text": "Replace the day's partition or match rows by a unique sales ID.",
        "explanation": "The same input then gives the same final result even if the process runs twice."
      },
      {
        "id": "data-007-4",
        "text": "Remove the confirmation so that the process never knows whether it succeeded.",
        "explanation": "This would make it even harder to handle failures."
      }
    ],
    "correctOptionId": "data-007-3",
    "explanation": "The process could not know whether the first attempt had succeeded, so a retry was reasonable. The load must therefore be idempotent. Common methods are to delete and reload a defined period in one transaction, or to use a merge with a unique business key. Checks that compare the number of rows and the total with the source detect remaining faults.",
    "takeaway": "A data load should give the same result whether it runs once or twice."
  },
  {
    "id": "data-008",
    "category": 9,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which description of the salaries is most accurate?",
    "code": null,
    "language": null,
    "data": "Employee | Monthly salary (kr)\n1        | 30,000\n2        | 32,000\n3        | 33,000\n4        | 35,000\n5        | 120,000",
    "options": [
      {
        "id": "data-008-1",
        "text": "The mean is 33,000 kr, but the median of 50,000 kr is closer to a typical salary here.",
        "explanation": "This gives the two measures the wrong values."
      },
      {
        "id": "data-008-2",
        "text": "The mean and the median are both 50,000 kr, since they always describe the same center.",
        "explanation": "They can differ considerably when the distribution is skewed."
      },
      {
        "id": "data-008-3",
        "text": "The median is 35,000 kr, since the highest value must be left out of the calculation.",
        "explanation": "The highest value is included, and the middle of five sorted values is the third."
      },
      {
        "id": "data-008-4",
        "text": "The mean is 50,000 kr, but the median of 33,000 kr is closer to a typical salary here.",
        "explanation": "One high value pulls the mean above four of the five salaries."
      }
    ],
    "correctOptionId": "data-008-4",
    "explanation": "The sum is 250,000 kr, and divided by five it gives a mean of 50,000 kr. The middle value in the sorted list is 33,000 kr. The median is not influenced by whether the highest salary is 120,000 or 1,200,000 kr. The mean is still useful, for example when the total salary cost is calculated.",
    "takeaway": "With skewed data, compare the mean with the median before describing a typical value."
  },
  {
    "id": "data-009",
    "category": 9,
    "difficulty": "advanced",
    "format": "data",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "Which campaign has the lowest cost per purchase, and what does the table show about clicks?",
    "code": null,
    "language": null,
    "data": "Campaign | Cost (kr) | Clicks | Purchases\nSearch   | 20,000    | 4,000  | 200\nSocial   | 20,000    | 10,000 | 250\nEmail    | 5,000     | 1,000  | 100",
    "options": [
      {
        "id": "data-009-1",
        "text": "Social, at 2 kr per purchase, because it received the most clicks",
        "explanation": "20,000 / 10,000 = 2 kr is the cost per click. The cost per purchase is 80 kr."
      },
      {
        "id": "data-009-2",
        "text": "Social, at 80 kr per purchase, because it received the most purchases",
        "explanation": "The calculation is correct, but the cost per purchase for Email is lower."
      },
      {
        "id": "data-009-3",
        "text": "Email, at 50 kr per purchase, even though it received the fewest clicks",
        "explanation": "5,000 / 100 = 50 kr, compared with 100 kr for Search and 80 kr for Social."
      },
      {
        "id": "data-009-4",
        "text": "Search, at 5 kr per purchase, because its visitors bought most frequently",
        "explanation": "5 kr is the cost per click, and Email has a higher conversion rate, 10% against 5%."
      }
    ],
    "correctOptionId": "data-009-3",
    "explanation": "The cost per purchase is 20,000 / 200 = 100 kr for Search, 20,000 / 250 = 80 kr for Social and 5,000 / 100 = 50 kr for Email. Many clicks do not automatically mean effective sales. The table still does not show that Email would keep the same cost if its budget were increased, since it may already have reached the most interested customers.",
    "takeaway": "Connect costs to the desired result, not to an intermediate step."
  },
  {
    "id": "data-010",
    "category": 9,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      10
    ],
    "passageId": null,
    "scenario": null,
    "question": "The numbers show purchases among visitors to two versions of a page. Which interpretation is correct?",
    "code": null,
    "language": null,
    "data": "Customer type       | Old page             | New page\nNew customers       | 10 of 100 (10%)      | 108 of 900 (12%)\nReturning customers | 270 of 900 (30%)     | 35 of 100 (35%)\nTotal               | 280 of 1,000 (28.0%) | 143 of 1,000 (14.3%)",
    "options": [
      {
        "id": "data-010-1",
        "text": "The new page has a lower rate in both groups, and the total therefore gives a correct picture of it.",
        "explanation": "The rate rises from 10% to 12% and from 30% to 35%."
      },
      {
        "id": "data-010-2",
        "text": "The new page has a higher rate in both groups, and the total is affected by a different mix of customers.",
        "explanation": "Most visitors to the new page were new customers, whose purchase rate is lower."
      },
      {
        "id": "data-010-3",
        "text": "The old page is better for each type of customer, and the total confirms this with 28.0%.",
        "explanation": "The old page has the lower rate in both groups."
      },
      {
        "id": "data-010-4",
        "text": "The table contains a calculation error, since a total can never point in another direction than its groups.",
        "explanation": "This is possible when the groups have very different sizes, and the calculations are correct."
      }
    ],
    "correctOptionId": "data-010-2",
    "explanation": "The phenomenon is called Simpson's paradox. The old page was seen mainly by returning customers, who often buy, while the new page was seen mainly by new customers. The total therefore compares different mixtures of people. If visitors had been assigned randomly to the pages, the groups would have been similar. The remaining uncertainty, especially with only 100 in some groups, should also be examined.",
    "takeaway": "Check the composition of the groups before comparing totals."
  },
  {
    "id": "data-011",
    "category": 9,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      10
    ],
    "passageId": "p9",
    "scenario": null,
    "question": "Why could the average delivery time improve while some customers had to wait longer?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-011-1",
        "text": "Late orders were given lower priority and were not counted until they had been delivered.",
        "explanation": "The measure rewarded quick new orders and left out those that were still waiting."
      },
      {
        "id": "data-011-2",
        "text": "Employees changed the delivery dates in the system so that late orders appeared early.",
        "explanation": "The analyst explicitly did not claim that anything had been falsified."
      },
      {
        "id": "data-011-3",
        "text": "Customers ordered smaller furniture, which can be delivered within seven days.",
        "explanation": "The passage mentions no change in what customers ordered."
      },
      {
        "id": "data-011-4",
        "text": "The calculation used the median, which ignores the orders with the longest delays.",
        "explanation": "The passage says that the average was used, for delivered orders only."
      }
    ],
    "correctOptionId": "data-011-1",
    "explanation": "The measure had two weaknesses that reinforced each other. The incentive made it unprofitable to deliver an order that was already late. At the same time, undelivered orders were missing from the data, so the consequence was invisible. The figure was calculated correctly but no longer described what the customers experienced.",
    "takeaway": "Ask both what a measure rewards and what it leaves out."
  },
  {
    "id": "data-012",
    "category": 9,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      10
    ],
    "passageId": "p9",
    "scenario": null,
    "question": "A support department measures only the average time for closed cases. Which proposal follows the reasoning in the passage best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "data-012-1",
        "text": "Add the age of open cases and the share of reopened cases, and investigate when they disagree.",
        "explanation": "This reveals waiting cases and cases that were closed too early."
      },
      {
        "id": "data-012-2",
        "text": "Lower the target for the average time, so that employees have a stronger reason to close cases.",
        "explanation": "This would strengthen the incentive to choose simple cases and close them too soon."
      },
      {
        "id": "data-012-3",
        "text": "Stop measuring the work, since every numerical target leads to an incorrect description of it.",
        "explanation": "The analyst argued that the problem was a single measure, not measurement itself."
      },
      {
        "id": "data-012-4",
        "text": "Include only cases closed within one day, so that difficult cases do not affect the average.",
        "explanation": "This would hide even more of the cases that customers experience as problems."
      }
    ],
    "correctOptionId": "data-012-1",
    "explanation": "The situation has the same structure as the deliveries. Open cases are missing from the average, and quick closing is rewarded even if the problem remains. Several measures that balance each other make it more difficult to improve a number without improving the result. They must also be interpreted, as shown by the rule that differences are investigated.",
    "takeaway": "Combine measures so that an improvement in one cannot hide a decline in another."
  },
  {
    "id": "design-001",
    "category": 10,
    "difficulty": "advanced",
    "format": "concept",
    "relatedLessons": [
      28,
      14
    ],
    "passageId": null,
    "scenario": null,
    "question": "A web application stores uploaded files on its own local disk and sessions in its own memory. Why does this make horizontal scaling difficult?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-001-1",
        "text": "A server with local files can handle only one user at any given moment.",
        "explanation": "A single server can serve many users. The difficulty arises when there are several servers."
      },
      {
        "id": "design-001-2",
        "text": "A request can reach another instance that lacks the files or the session.",
        "explanation": "The instances are not interchangeable as long as each one has unique state."
      },
      {
        "id": "design-001-3",
        "text": "A load balancer can distribute traffic only to servers without a disk.",
        "explanation": "Servers can have disks. What matters is where the necessary state is stored."
      },
      {
        "id": "design-001-4",
        "text": "A larger server would be required, since extra instances cannot share a database.",
        "explanation": "Several instances can use the same database, and it is a common design."
      }
    ],
    "correctOptionId": "design-001-2",
    "explanation": "Horizontal scaling adds instances that should be able to handle any request. State that exists in only one of them breaks this assumption. If files are moved to shared object storage and sessions to a common store, instances can be added, replaced and removed freely. The shared components must then be dimensioned and protected against failure.",
    "takeaway": "Stateless application instances are easier to scale because any of them can do the work."
  },
  {
    "id": "design-002",
    "category": 10,
    "difficulty": "advanced",
    "format": "scenario",
    "relatedLessons": [
      6,
      28
    ],
    "passageId": null,
    "scenario": "A public API returns a customer with the fields id and name. Hundreds of external programs use it. The company wants to add the optional field \"language\" to the response without disturbing existing programs. The documentation tells clients to ignore unknown fields.",
    "question": "Which approach is most suitable?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-002-1",
        "text": "Rename the field name to customer_name at the same time to make the response clearer.",
        "explanation": "Programs that read name would stop working."
      },
      {
        "id": "design-002-2",
        "text": "Remove the old version the same day and ask all of the clients to update immediately.",
        "explanation": "This forces hundreds of independent owners to act without a reason."
      },
      {
        "id": "design-002-3",
        "text": "Add the optional field to the current version and leave the existing fields unchanged.",
        "explanation": "The change is backward compatible for clients that follow the documentation."
      },
      {
        "id": "design-002-4",
        "text": "Change the type of id from a number to an object that also contains the language.",
        "explanation": "This changes the meaning and type of a field that clients already use."
      }
    ],
    "correctOptionId": "design-002-3",
    "explanation": "An added optional field can normally be ignored by existing clients. Removed fields, changed names, changed types and new required inputs are breaking changes. These need a new version and a transition period. Tests that validate responses against the published contract help the company discover an accidental break before the release.",
    "takeaway": "Extend an API by adding, and use a new version when something must be removed or changed."
  },
  {
    "id": "design-003",
    "category": 10,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      28
    ],
    "passageId": null,
    "scenario": "An order service stores an order in its database and then sends the event \"OrderCreated\" to a message queue. Sometimes the program crashes between the two steps. The order then exists, but the warehouse never receives the event. The database and the queue cannot take part in the same transaction.",
    "question": "Which design solves the problem most reliably?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-003-1",
        "text": "Send the event before the order is stored, so that the warehouse always receives it in time.",
        "explanation": "A crash then leaves an event for an order that does not exist."
      },
      {
        "id": "design-003-2",
        "text": "Repeat both steps from the beginning whenever the program is restarted after a crash.",
        "explanation": "Without a record of what succeeded, orders and events could be duplicated or missed."
      },
      {
        "id": "design-003-3",
        "text": "Wait one second between the steps, so that the database has time to finish its work.",
        "explanation": "The pause makes the vulnerable interval longer and does not connect the steps."
      },
      {
        "id": "design-003-4",
        "text": "Commit the order and event together, then publish from a separate worker.",
        "explanation": "Either both are stored or neither, and the process can repeat the sending after a failure."
      }
    ],
    "correctOptionId": "design-003-4",
    "explanation": "The method is called the transactional outbox. The event is written to a table in the same transaction as the order. A separate process reads the table, publishes the events and marks them as sent. If it fails after publishing but before marking, the event is sent again. Receivers must therefore handle duplicates, for example with the event's ID.",
    "takeaway": "When two systems cannot share a transaction, store the intention together with the data."
  },
  {
    "id": "design-004",
    "category": 10,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      28
    ],
    "passageId": null,
    "scenario": "A company with five developers has one application with 3,000 users. Releases take ten minutes, and the load is low. The code has become difficult to change because all parts read each other's tables directly. A consultant suggests dividing the application into 14 microservices.",
    "question": "Which recommendation is best justified by the situation?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-004-1",
        "text": "Create the 14 services immediately, since a separate network call always produces good boundaries.",
        "explanation": "Services with unclear responsibilities can become just as strongly connected, but over a network."
      },
      {
        "id": "design-004-2",
        "text": "Create one service for each database table, since small services are always easier to change.",
        "explanation": "Ordinary changes would then often involve many services and complicated coordination."
      },
      {
        "id": "design-004-3",
        "text": "Define module boundaries first and extract services as concrete needs emerge.",
        "explanation": "The actual problem is unclear boundaries, and this can be solved without distributed operation."
      },
      {
        "id": "design-004-4",
        "text": "Keep the code unchanged, since an application with a low load cannot have a problem with its design.",
        "explanation": "The difficulty of making changes is a real cost, even when the performance is good."
      }
    ],
    "correctOptionId": "design-004-3",
    "explanation": "Microservices can provide independent releases, scaling and ownership. The price is network failures, distributed data, monitoring and more operational work. Here there are few developers, quick releases and a low load. A modular monolith handles the documented problem at a lower cost. Clear boundaries also make it easier to extract a service later, if for example one part needs to be scaled separately.",
    "takeaway": "Solve unclear boundaries first. Distribution does not create good boundaries by itself."
  },
  {
    "id": "design-005",
    "category": 10,
    "difficulty": "expert",
    "format": "scenario",
    "relatedLessons": [
      28,
      14
    ],
    "passageId": null,
    "scenario": "A store shows product prices from a cache that is updated every ten minutes. This keeps the load on the database low. Prices sometimes change during campaigns, and the store must never charge a price that was not valid when the purchase was confirmed.",
    "question": "Which design provides the best balance?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-005-1",
        "text": "Show the cached price while customers browse, and check the current price when the purchase is confirmed.",
        "explanation": "Many readings remain inexpensive, while the decisive moment uses the authoritative source."
      },
      {
        "id": "design-005-2",
        "text": "Use the cached price for the payment as well, since the customer has already seen it on the product page.",
        "explanation": "The price could be up to ten minutes old and break the store's rule."
      },
      {
        "id": "design-005-3",
        "text": "Remove the cache from all pages, since any outdated price makes a store impossible to operate.",
        "explanation": "Slightly old values can be acceptable during browsing, and the database would receive a much higher load."
      },
      {
        "id": "design-005-4",
        "text": "Extend the lifetime to one day, since the price then changes less often during a single visit.",
        "explanation": "The cached value would be outdated for longer and more often incorrect."
      }
    ],
    "correctOptionId": "design-005-1",
    "explanation": "The same information can have different requirements in different steps. When customers browse, availability and speed matter most, and a small delay is acceptable. At confirmation, correctness is required. If the price has changed, the customer must see this and approve the new price. The cache can also be updated when a campaign begins, but the final check is still needed.",
    "takeaway": "Decide the required freshness for each decision, not for the entire system."
  },
  {
    "id": "design-006",
    "category": 10,
    "difficulty": "expert",
    "format": "troubleshooting",
    "relatedLessons": [
      28
    ],
    "passageId": null,
    "scenario": "A travel site calls an external service for weather information. When the weather service becomes slow, the entire site stops responding, including pages that do not show weather. Every call waits up to 60 seconds, and all 200 of the site's worker threads become occupied.",
    "question": "Which combination limits the damage best?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-006-1",
        "text": "A longer timeout, twice as many worker threads and automatic repetition of all the weather calls",
        "explanation": "More calls would wait for longer, and the repetitions would increase the load further."
      },
      {
        "id": "design-006-2",
        "text": "A faster database, a larger cache for images and more processor cores for the travel site",
        "explanation": "These do not address threads that are waiting for the external service."
      },
      {
        "id": "design-006-3",
        "text": "A separate page address for the weather, a new color for the warning and a longer cache for style sheets",
        "explanation": "The way the page is presented does not stop the calls from occupying the threads."
      },
      {
        "id": "design-006-4",
        "text": "A short timeout, a limit on simultaneous weather calls and a page that works without the forecast",
        "explanation": "The slow dependency can then use only a limited part of the resources, and the main function continues."
      }
    ],
    "correctOptionId": "design-006-4",
    "explanation": "The failure spreads because a less important function shares all worker threads with everything else. A timeout releases resources, and a separate limit, called a bulkhead, protects the remaining capacity. A circuit breaker can stop calls for a while when many of them fail. The site then shows the travel information with a note that the forecast is missing. This is called graceful degradation.",
    "takeaway": "Limit how much a slow dependency can use, and decide what still works without it."
  },
  {
    "id": "design-007",
    "category": 10,
    "difficulty": "expert",
    "format": "data",
    "relatedLessons": [
      28
    ],
    "passageId": null,
    "scenario": null,
    "question": "Every request needs all three components. Assume that failures are independent and that any one working application server can handle the entire load. Approximately how does the total availability change if one application server becomes two?",
    "code": null,
    "language": null,
    "data": "Component          | Availability\nLoad balancer      | 99.9%\nApplication server | 99.0% each\nDatabase           | 99.9%",
    "options": [
      {
        "id": "design-007-1",
        "text": "From about 99.0% to about 99.99%",
        "explanation": "These are the values for the application layer alone, without the other two components."
      },
      {
        "id": "design-007-2",
        "text": "From about 98.8% to about 99.8%",
        "explanation": "One server gives 0.999 × 0.99 × 0.999, and two servers give 0.999 × 0.9999 × 0.999."
      },
      {
        "id": "design-007-3",
        "text": "From about 98.8% to about 99.99%",
        "explanation": "The load balancer and the database still limit the total to about 99.8%."
      },
      {
        "id": "design-007-4",
        "text": "From about 99.6% to about 99.9%",
        "explanation": "An average of the values cannot be used when all of the components are required."
      }
    ],
    "correctOptionId": "design-007-2",
    "explanation": "Components that are all required are multiplied: 0.999 × 0.99 × 0.999 = 0.988. Two parallel servers fail together with the probability 0.01 × 0.01 = 0.0001, so the layer has 99.99% availability. The total becomes 0.999 × 0.9999 × 0.999 = 0.998. The next improvement should concern the load balancer or the database. In reality, failures are often not independent, since the servers can share code, power or configuration.",
    "takeaway": "Required components multiply their availability, so the weakest links limit the whole."
  },
  {
    "id": "design-008",
    "category": 10,
    "difficulty": "advanced",
    "format": "reading",
    "relatedLessons": [
      28
    ],
    "passageId": "p10",
    "scenario": null,
    "question": "What did the message queue improve, and what new requirement did it create?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-008-1",
        "text": "Payments no longer had to be completed, but customers had to confirm each event.",
        "explanation": "The order service still waited for the payment."
      },
      {
        "id": "design-008-2",
        "text": "Email failures no longer stopped orders, but receivers had to handle repeated events.",
        "explanation": "Work was separated in time, and at-least-once delivery made duplicates possible."
      },
      {
        "id": "design-008-3",
        "text": "Orders were visible everywhere immediately, but the email service had to be removed.",
        "explanation": "Visibility became delayed, and the email service remained."
      },
      {
        "id": "design-008-4",
        "text": "Each event was delivered exactly once, but the warehouse had to work more slowly.",
        "explanation": "The passage says at least once, and 35 customers received double deliveries."
      }
    ],
    "correctOptionId": "design-008-2",
    "explanation": "Asynchronous messages remove the need for all services to work at the same moment. In exchange, the sender does not know when the work will be finished, and the same message may arrive again. The warehouse solved this by storing the event's ID in the same transaction as the reservation, which made the handling idempotent.",
    "takeaway": "A queue increases tolerance for failures but requires receivers that handle repetition."
  },
  {
    "id": "design-009",
    "category": 10,
    "difficulty": "expert",
    "format": "reading",
    "relatedLessons": [
      28
    ],
    "passageId": "p10",
    "scenario": null,
    "question": "Why is it reasonable that the company uses different solutions for ordinary goods and custom-made products?",
    "code": null,
    "language": null,
    "data": null,
    "options": [
      {
        "id": "design-009-1",
        "text": "Custom-made products are ordered more often, so the queue cannot handle their messages in time.",
        "explanation": "The passage provides no information about higher numbers or a lack of capacity."
      },
      {
        "id": "design-009-2",
        "text": "Ordinary goods have no limited stock, so two orders can never compete for the same item.",
        "explanation": "The passage describes how two orders can compete for the last item in stock."
      },
      {
        "id": "design-009-3",
        "text": "Asynchronous messages cannot contain prices, so expensive products must use another method.",
        "explanation": "The passage mentions no such technical limitation."
      },
      {
        "id": "design-009-4",
        "text": "A wrong confirmation costs more for one group than for the other.",
        "explanation": "A refund is acceptable for a few ordinary orders, while a custom-made product requires certainty first."
      }
    ],
    "correctOptionId": "design-009-4",
    "explanation": "The company accepts a small number of overbookings for ordinary goods because the process becomes faster and more tolerant of failures. For custom-made products, the consequence is so expensive that it instead accepts waiting for a reservation. Consistency is thus a business decision for each type of operation and not a property that must be identical everywhere.",
    "takeaway": "Choose the level of consistency from the cost of being wrong."
  }
];
