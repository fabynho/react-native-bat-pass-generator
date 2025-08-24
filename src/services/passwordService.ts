export default function generatePassword() {
    let password: string = '';

    const uppercaseChars: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars: string = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars: string = '0123456789';
    const specialChars: string = '!@#$%^&*()-_+=~`[]{}|:;"<>,.?/';

    const allChars: string = uppercaseChars + lowercaseChars + numberChars + specialChars;
    let passwordLenght = 12

    for (let i = 0; i < passwordLenght; i++){
        const randomIndex = Math.floor(Math.random() * allChars.length)
        password += allChars[randomIndex];
    }

    return password;
}