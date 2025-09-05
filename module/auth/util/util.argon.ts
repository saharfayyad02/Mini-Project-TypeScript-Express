import argon2 from 'argon2'

export const createArgonHash = (textValue: string) => {
    return argon2.hash(textValue);
}

export const verfiyArgonHash = (textValue: string, HashValue: string) =>{
    return argon2.verify(HashValue,textValue)
}