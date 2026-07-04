// to set date and time
// 1st Style : new Date()  :    return Current Date an time

// var a = new Date()
// // console.log(a);         Fri Feb 06 2026 23:14:08 GMT+0530 (India Standard Time)

// console.log(a.toString());      /* Returns a string representation of a date. The       Fri Feb 06 2026 23:16:12 GMT+0530 (India Standard Time)
// format of the string depends on the locale*/
// console.log(a.toDateString());      // Returns a date as a string value.        Fri Feb 06 2026
// console.log(a.toTimeString());      // Returns a time as a string value         23:17:22 GMT+0530 (India Standard Time)

// console.log(a.toLocaleString());    /* Converts a date and time to a string(Short Form) by      2/6/2026, 11:17:36 PM
// using the current or specified locale */
// console.log(a.toLocaleDateString());    /* Converts a date to a string(Short Form) by           2/6/2026
// using the current or specified locale */
// console.log(a.toLocaleTimeString());    /* Converts a time to a string(Short Form) by           11:19:20 PM
// using the current or specified locale */
// console.log(a.toISOString());   // Returns a short date as a string value in ISO format.        2026-02-06T17:49:39.141Z




// 2nd Style  : new Date(year,month,day,hour,minute,second,millisecond)
//we have to specify atleast two items in Date
// if we pass a single argument in Date then it treat it as milliseconds

// var a = new Date(2025, 7, 12, 15, 30, 30, 5000);
// var b = new Date(2025, 7, 12, 15, 30, 30);
// var c = new Date(2025, 7, 12, 15, 30);
// var d = new Date(2025, 7, 12, 15);
// var e = new Date(2025, 7, 12);
// var f = new Date(2025, 7);
// var g = new Date(2025);
// console.log(a.toLocaleString());        8/12/2025, 3:30:35 PM
// console.log(b.toLocaleString());        8/12/2025, 3:30:30 PM
// console.log(c.toLocaleString());        8/12/2025, 3:30:00 PM
// console.log(d.toLocaleString());        8/12/2025, 3:00:00 PM
// console.log(e.toLocaleString());        8/12/2025, 12:00:00 AM
// console.log(f.toLocaleString());        8/1/2025,  12:00:00 AM
// console.log(g.toLocaleString());        1/1/1970,  5:30:02 AM


// 3rd Style  : new Date(milliseconds)

// var a = new Date(10000000);
// // console.log(a.toLocaleString());            1/1/1970, 8:16:40 AM
// var a = new Date("2026/08/12 15:30:30");
// console.log(a.toLocaleString());               8/12/2026, 3:30:30 PM     




// to get date and time

// var a = new Date(2025,10,11,3,30,30,1500);
// console.log(a.getFullYear());           2025
// console.log(a.getMonth());              10
// console.log(a.getDate());               11
// console.log(a.getHours());              3
// console.log(a.getMinutes());            30
// console.log(a.getSeconds());            31
// console.log(a.getMilliseconds());       500
// console.log(a.getUTCDate());            10
// console.log(a.getTime());   // milliseconds Since 1 Jan 1970        1762812031500
// console.log(a.getDay());    // week day                             2
// console.log(Date.now());    // milliseconds Since 1 Jan 1970        1770400608851
