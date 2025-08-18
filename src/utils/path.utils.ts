export const parseUrl=()=>{
    const l = window.location;
    return `${l.protocol}//${l.host}`
}