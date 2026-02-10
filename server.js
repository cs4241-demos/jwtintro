const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const SECRET_KEY = 'super-secret-key';

/**
 * Login route
 * Accepts any username and returns a JWT
 */
app.post('/login', (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    const payload = {
        username
    };

    const token = jwt.sign(payload, SECRET_KEY, {
        expiresIn: '1h'
    });

    res.json({ token });
});

/**
 * Protected route
 * Requires Authorization: Bearer <token>
 */
app.get('/protected', (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).send('Unauthorized');
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        res.json({
            message: 'Access granted',
            user: decoded
        });
    } catch (err) {
        res.status(403).send('Invalid token');
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
