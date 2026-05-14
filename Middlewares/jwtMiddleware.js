const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
    console.log("Inside jwtMiddleware");
    
    // Get token from headers
    const token = req.headers['authorization']?.split(" ")[1];
    
    if (token) {
        try {
            // Verify token
            const jwtResponse = jwt.verify(token, process.env.JWTPASSWORD || 'supersecretkey');
            console.log(jwtResponse);
            
            // Add userId to request
            req.userId = jwtResponse.userId;
            next();
        } catch (err) {
            res.status(401).json("Authorization failed... Please Login!!!");
        }
    } else {
        res.status(404).json("Authorization failed... Token is missing!!!");
    }
}

module.exports = jwtMiddleware;
