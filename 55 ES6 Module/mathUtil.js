export const PI = 3.1415;

export function getCircumference(radius){
    return 2* PI * radius;
}
export function getArea(radius){
    return PI * radius * radius;
}
export function getVolume(radius){ // export function to be able to export things elswhere
    return 4 * PI * radius * radius;
}