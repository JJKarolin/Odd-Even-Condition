console.log("\n"+"ODD Numbers and EVEN Numbers");
for(i = 1; i <= 10;i++)
{
    n = i % 2;
    if(n == 0)
    {
        console.log(i + " is a ENEN Number");
    }
    else
    {
        console.log(i + " is a ODD Number");
    }
}
console.log("\n"+"Table");
num = 3;
for(i = 1; i <= 16;i++)
{
    n = i * num % 2;
    if(n == 0)
       console.log(i + " * " + num + " = " + i * num + " (is a EVEN Number)");
    else
       console.log(i + " * " + num + " = " + i * num + " (is a ODD Number)");
}
// console.clear();