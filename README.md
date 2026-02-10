## JWT Introduction

### Testing the server code
1. Download [Postman API](https://www.postman.com/downloads/). If you have a mac,
   use the Web version instead that is halfway down the page
2. Create a new request
   - `Method`: POST
   - `URL`: http://localhost:3000/login
   - Headers
     - `Key`: Content-Type            `Value`: application/json
   - `Body`
     - Select Body -> raw -> JSON
```json
          {
             "username": "alice",
             "password": "alice123"
          }
```
3. Click on the `SEND` button
4. You should get a response with a token in the BODY. Copy the token string but do not include
   double quotes. You will need the token for the next part

### Test the protected route using the token
1. Create another request
   - `Method`: GET
   - `URL`: http://localhost:3000/protected
2. Authorization tab
   - `Type`: Bearer Token
   - `Token`:  Paste the token you copied 
3. Make sure to delete the Body from the previous POST request
4. Click on the `SEND` button