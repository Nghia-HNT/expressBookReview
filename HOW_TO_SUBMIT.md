# How to submit this repository

## 1. Create/fork the repository

Fork this original repository:

```text
https://github.com/ibm-developer-skills-network/expressBookReview
```

Your repo should look like:

```text
https://github.com/YOUR_GITHUB_USERNAME/expressBookReview
```

## 2. Replace placeholder username

In the file `githubrepo` and `generate_outputs.sh`, replace:

```text
YOUR_GITHUB_USERNAME
```

with your real GitHub username.

## 3. Install and run

```bash
npm install
npm start
```

Open another terminal:

```bash
bash generate_outputs.sh
```

This regenerates the 10 required cURL output files from real cURL commands.

## 4. Push to GitHub

```bash
git add .
git commit -m "Complete express book review assignment"
git push
```

## 5. Submit question 11 URL

If your grader asks for `general.js`, submit:

```text
https://github.com/YOUR_GITHUB_USERNAME/expressBookReview/blob/main/general.js
```

If your repo uses router path, submit:

```text
https://github.com/YOUR_GITHUB_USERNAME/expressBookReview/blob/main/router/general.js
```
