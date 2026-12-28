/*function getdata(dataID)
{
    setTimeout (()=>
{
    console.log("data",dataID);
},2000)
}

getdata(1);

getdata(2);

getdata(3);*/
//toh yaha pe tino data sath m aa rhe h and we want phle 1 aaye fir 2 fir 3 
//jaise insta h toh phle username milega tbhi password dhundha jayega 
function getdata(dataID,getNextData)
{
    setTimeout (()=>
{
    console.log("data",dataID);
    if (getNextData)
    {
        getNextData();
    }
},2000);
}

getdata(1,()=>
{
    getdata(2,()=>
    {
        getdata(3);
    });
});
//but this is not a good way of programming because its very complex to understand 


