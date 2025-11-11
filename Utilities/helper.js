export function generateRandomEmail(){
    const currentDate = Date.now();
    const uniqueEmail = `user${currentDate}@test.com`;
    return uniqueEmail;
}