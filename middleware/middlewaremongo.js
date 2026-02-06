const logger = (req, res, next) => {
    console.log(`${req.method}, ${req.url}`);
    next();
};

const validationStudent = (req, res, next) => {
    const { name, password } = req.body;
    if (!name || !password) {
        return res.status(400).json({ message: "Name and password are required" });
    }
    if(!name){
        return res.status(400).json({ message: "Name is required" });
    }
    if(!password){
        return res.status(400).json({ message: "Password is required" });
    }
    next();
};

module.exports = { logger, validationStudent };