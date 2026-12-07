export const validateEmail=(email)=>{
    const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //[^\s@]+:allow any character except a space or an @ symbol one or more times.
    //@ : character in the middle of the email address.
    // \.: • escape it. This forces the pattern to search for a real dot character.

    return regex.test(email);
}

export const getInitials=(name)=>{
    if (!name) return "";

    const words=name.split(" ");
    let initials="";
    for (let i=0;i< Math.min(words.length,2);i++){
        initials+=words[i][0];
    }
    return initials.toUpperCase();
}