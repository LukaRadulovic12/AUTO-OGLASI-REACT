import bcrypt from "bcrypt"

async function hashPassword(password) {
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
}

async function verifyPassword(password, hashedPassword) {
    if (!password || !hashedPassword) return false;
    // stari nalozi u bazi imaju lozinku kao obican tekst (pre uvodjenja bcrypt-a)
    if (!/^\$2[aby]\$/.test(hashedPassword)) {
        return password === hashedPassword;
    }
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
}

export {
    hashPassword,
    verifyPassword
}