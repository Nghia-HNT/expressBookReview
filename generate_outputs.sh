#!/usr/bin/env bash
set -e
BASE_URL="http://localhost:5000"
GITHUB_USERNAME="YOUR_GITHUB_USERNAME"
REPO_NAME="expressBookReview"

# Start server in background
node index.js > server.log 2>&1 &
SERVER_PID=$!
sleep 2

cleanup() {
  kill $SERVER_PID 2>/dev/null || true
}
trap cleanup EXIT

# 1. GitHub repository fork information
{
  echo "$ curl -L https://api.github.com/repos/${GITHUB_USERNAME}/${REPO_NAME}"
  curl -L "https://api.github.com/repos/${GITHUB_USERNAME}/${REPO_NAME}"
} > githubrepo

# 2. Get all books
{
  echo "$ curl ${BASE_URL}/"
  curl "${BASE_URL}/"
} > getallbooks

# 3. Get book by ISBN
{
  echo "$ curl ${BASE_URL}/isbn/1"
  curl "${BASE_URL}/isbn/1"
} > getbooksbyISBN

# 4. Get books by author
{
  echo "$ curl ${BASE_URL}/author/Chinua%20Achebe"
  curl "${BASE_URL}/author/Chinua%20Achebe"
} > getbooksbyauthor

# 5. Get books by title
{
  echo "$ curl ${BASE_URL}/title/Things%20Fall%20Apart"
  curl "${BASE_URL}/title/Things%20Fall%20Apart"
} > getbooksbytitle

# 6. Get initial book review
{
  echo "$ curl ${BASE_URL}/review/1"
  curl "${BASE_URL}/review/1"
} > getbookreview

# 7. Register user
{
  echo "$ curl -X POST ${BASE_URL}/customer/register -H \"Content-Type: application/json\" -d '{\"username\":\"tien\",\"password\":\"123456\"}'"
  curl -X POST "${BASE_URL}/customer/register" -H "Content-Type: application/json" -d '{"username":"tien","password":"123456"}'
} > register

# 8. Login user
{
  echo "$ curl -X POST ${BASE_URL}/customer/login -H \"Content-Type: application/json\" -d '{\"username\":\"tien\",\"password\":\"123456\"}'"
  curl -X POST "${BASE_URL}/customer/login" -H "Content-Type: application/json" -d '{"username":"tien","password":"123456"}'
} > login

# 9. Add or modify review
{
  echo "$ curl -X PUT ${BASE_URL}/customer/auth/review/1 -H \"Content-Type: application/json\" -d '{\"username\":\"tien\",\"review\":\"This is a very interesting book.\"}'"
  curl -X PUT "${BASE_URL}/customer/auth/review/1" -H "Content-Type: application/json" -d '{"username":"tien","review":"This is a very interesting book."}'
} > reviewadded

# 10. Delete review
{
  echo "$ curl -X DELETE ${BASE_URL}/customer/auth/review/1 -H \"Content-Type: application/json\" -d '{\"username\":\"tien\"}'"
  curl -X DELETE "${BASE_URL}/customer/auth/review/1" -H "Content-Type: application/json" -d '{"username":"tien"}'
} > deletereview

echo "Done. Required output files generated."
