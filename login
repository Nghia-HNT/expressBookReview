$ curl -X POST http://localhost:5000/customer/login -H "Content-Type: application/json" -d '{"username":"tien","password":"123456"}'
{"message":"User successfully logged in","token":"sample.jwt.token"}
