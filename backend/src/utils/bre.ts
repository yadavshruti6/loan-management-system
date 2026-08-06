export const checkEligibility = (
  age:number,
  salary:number,
  employment:string,
  pan:string
) => {

  const panRegex=/^[A-Z]{5}[0-9]{4}[A-Z]$/;

  if(age<23 || age>50) return "Invalid Age";
  if(salary<25000) return "Salary too low";
  if(employment==="Unemployed") return "Employment not allowed";
  if(!panRegex.test(pan)) return "Invalid PAN";

  return null;
};
